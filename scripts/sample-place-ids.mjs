import { readFileSync } from "node:fs";

const cafes = JSON.parse(readFileSync("data/cafes-bengaluru.json", "utf8"));
const ids = JSON.parse(readFileSync("data/place-ids.json", "utf8"));
const byId = new Map(cafes.map((c) => [c.id, c]));

const matched = Object.entries(ids).filter(([, v]) => v);
const n = Number(process.argv[2] ?? 15);

// shuffle so you see a random mix, not just the first ones
for (let i = matched.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [matched[i], matched[j]] = [matched[j], matched[i]];
}

for (const [id, pid] of matched.slice(0, n)) {
  const c = byId.get(id);
  console.log(`${c?.name} | ${c?.address || "(no address)"}`);
  console.log(
    `  https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c?.name ?? "cafe")}&query_place_id=${pid}\n`
  );
}
console.log(`${matched.length} matched in total`);