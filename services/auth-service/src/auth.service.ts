import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { users as seedUsers, type Role, type User } from "@climateos/utilities";

export interface Account extends User {
  passwordHash: string;
  mfaSecret: string;
}

const secret = process.env.JWT_SECRET ?? "climateos-dev-signing-key";

function encode(value: object): string {
  return Buffer.from(JSON.stringify(value)).toString("base64url");
}

function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 32).toString("hex");
  return salt + ":" + hash;
}

export class AuthService {
  private accounts: Account[] = seedUsers.map((user) => ({
    ...user,
    passwordHash: hashPassword("climateos"),
    mfaSecret: "CLIMATEOSAmina2026",
  }));

  register(input: { email: string; fullName: string; role: Role; organization: string; country: User["country"]; password: string }): User {
    if (this.accounts.some((account) => account.email === input.email)) {
      throw new Error("An account with that email already exists");
    }
    const account: Account = {
      id: "usr_" + randomBytes(4).toString("hex"),
      email: input.email,
      fullName: input.fullName,
      role: input.role,
      organization: input.organization,
      country: input.country,
      mfaEnabled: false,
      status: "active",
      passwordHash: hashPassword(input.password),
      mfaSecret: randomBytes(10).toString("hex"),
    };
    this.accounts.push(account);
    return this.publicUser(account);
  }

  authenticate(email: string, password: string, otp?: string): { token: string; user: User } {
    const account = this.accounts.find((item) => item.email === email);
    if (!account || !this.passwordMatches(password, account.passwordHash)) {
      throw new Error("Unauthorized");
    }
    if (account.mfaEnabled && !this.verifyTotp(account.mfaSecret, otp ?? "")) {
      throw new Error("Unauthorized MFA code required");
    }
    return { token: this.sign(account), user: this.publicUser(account) };
  }

  verify(token: string): User {
    const [header, body, signature] = token.split(".");
    if (!header || !body || !signature) throw new Error("Unauthorized");
    const expected = createHmac("sha256", secret).update(header + "." + body).digest("base64url");
    const left = Buffer.from(signature);
    const right = Buffer.from(expected);
    if (left.length !== right.length || !timingSafeEqual(left, right)) throw new Error("Unauthorized");
    const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as { sub: string; exp: number };
    if (payload.exp < Math.floor(Date.now() / 1000)) throw new Error("Unauthorized");
    const account = this.accounts.find((item) => item.id === payload.sub);
    if (!account) throw new Error("Unauthorized");
    return this.publicUser(account);
  }

  private sign(account: Account): string {
    const header = encode({ alg: "HS256", typ: "JWT" });
    const body = encode({ sub: account.id, role: account.role, exp: Math.floor(Date.now() / 1000) + 60 * 60 * 8 });
    const signature = createHmac("sha256", secret).update(header + "." + body).digest("base64url");
    return header + "." + body + "." + signature;
  }

  private passwordMatches(password: string, encoded: string): boolean {
    const [salt, hash] = encoded.split(":");
    const actual = scryptSync(password, salt, 32);
    const expected = Buffer.from(hash, "hex");
    return actual.length === expected.length && timingSafeEqual(actual, expected);
  }

  private verifyTotp(mfaSecret: string, otp: string): boolean {
    if (!otp) return false;
    const counter = Math.floor(Date.now() / 30000);
    return [counter - 1, counter, counter + 1].some((step) => this.hotp(mfaSecret, step) === otp);
  }

  private hotp(mfaSecret: string, counter: number): string {
    const buffer = Buffer.alloc(8);
    buffer.writeBigUInt64BE(BigInt(counter));
    const digest = createHmac("sha1", mfaSecret).update(buffer).digest();
    const offset = digest[digest.length - 1] & 0xf;
    const binary = ((digest[offset] & 0x7f) << 24) | (digest[offset + 1] << 16) | (digest[offset + 2] << 8) | digest[offset + 3];
    return String(binary % 1_000_000).padStart(6, "0");
  }

  private publicUser(account: Account): User {
    const { passwordHash: _password, mfaSecret: _secret, ...user } = account;
    return user;
  }
}
