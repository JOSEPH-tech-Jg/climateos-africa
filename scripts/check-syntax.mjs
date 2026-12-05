import fs from "node:fs";
const s = fs.readFileSync(new URL("./materialize-domains.mjs", import.meta.url), "utf8");
let ticks = 0;
s.split("\n").forEach((line, index) => {
  const count = [...line].filter((c) => c === "`").length;
  if (count) {
    ticks += count;
    console.log(index + 1, count, ticks % 2, line.slice(0, 80));
  }
});
try {
  await import("./materialize-domains.mjs");
} catch (error) {
  console.error(error);
}
