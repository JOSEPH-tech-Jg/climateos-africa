import { generateOtp, safeEqual, sha256 } from "./crypto";

describe("crypto helpers", () => {
  it("produces six digit OTP codes", () => {
    for (let i = 0; i < 50; i += 1) {
      expect(generateOtp()).toMatch(/^\d{6}$/);
    }
  });

  it("hashes deterministically", () => {
    expect(sha256("climateos")).toBe(sha256("climateos"));
    expect(sha256("climateos")).not.toBe(sha256("ClimateOS"));
    expect(sha256("climateos")).toHaveLength(64);
  });

  it("compares strings without leaking length", () => {
    expect(safeEqual("abc", "abc")).toBe(true);
    expect(safeEqual("abc", "abd")).toBe(false);
    expect(safeEqual("abc", "abcd")).toBe(false);
  });
});
