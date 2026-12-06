import { createHash } from "node:crypto";
export class VaultService {
  seal(name: string, contents: string) {
    return { name, sha256: createHash("sha256").update(contents).digest("hex"), retained: true };
  }
}
