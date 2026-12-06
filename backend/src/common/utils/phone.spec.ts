import { isKenyanPhone, normalizePhone } from "./phone";

describe("normalizePhone", () => {
  it("normalises local Kenyan numbers", () => {
    expect(normalizePhone("0712 345 678")).toBe("+254712345678");
    expect(normalizePhone("0712345678")).toBe("+254712345678");
  });

  it("normalises international Kenyan numbers", () => {
    expect(normalizePhone("254712345678")).toBe("+254712345678");
    expect(normalizePhone("+254712345678")).toBe("+254712345678");
    expect(normalizePhone("00254712345678")).toBe("+254712345678");
  });

  it("accepts the 01 mobile range", () => {
    expect(normalizePhone("0112345678")).toBe("+254112345678");
    expect(isKenyanPhone("0112345678")).toBe(true);
  });

  it("rejects invalid numbers", () => {
    expect(isKenyanPhone("12345")).toBe(false);
    expect(isKenyanPhone("+15551234567")).toBe(false);
  });
});
