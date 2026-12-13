import { readFileSync } from "node:fs";

const cafes = JSON.parse(readFileSync("data/cafes-bengaluru.json", "utf8"));
const ids = JSON.parse(readFileSync("data/place-ids.json", "utf8"));

const missing = cafes.filter((c) => !ids[c.id]);
const matched = cafes.length - missing.length;
console.log(
  `${matched} matched, ${missing.length} without an ID (${Math.round((matched / cafes.length) * 100)}% matched)`
);

const counts = new Map();
for (const c of missing) counts.set(c.name, (counts.get(c.name) ?? 0) + 1);

console.log("\nMost common names without an ID:");
for (const [name, n] of [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 15)) {
  console.log(`  ${n} x ${name}`);
}