/**
 * Normalise phone numbers to E.164 for the supported markets. Kenya is the
 * primary market; the other prefixes are accepted for regional expansion.
 */
export function normalizePhone(input: string): string {
  if (!input) return "";
  let value = input.trim().replace(/[\s()-]/g, "");
  if (value.startsWith("00")) value = `+${value.slice(2)}`;
  if (value.startsWith("0")) {
    value = `+254${value.slice(1)}`;
  } else if (value.startsWith("7") || value.startsWith("1")) {
    value = `+254${value}`;
  } else if (value.startsWith("254")) {
    value = `+${value}`;
  }
  return value;
}

export function isKenyanPhone(input: string): boolean {
  return /^\+254(7|1)\d{8}$/.test(normalizePhone(input));
}
