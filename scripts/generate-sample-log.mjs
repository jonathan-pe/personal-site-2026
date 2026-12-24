// Writes the made-up log file behind the log viewer demo.
// Run with: node scripts/generate-sample-log.mjs
import { writeFileSync } from "node:fs";

const lineCount = 100_000;
const messages = [
  "epoch started",
  "batch loaded",
  "checkpoint saved",
  "worker ready",
  "cache hit",
  "metrics flushed",
  "retrying shard",
  "shard complete",
];

// Seeded, so running this again writes the same file.
let seed = 2026;
function random(max) {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return Math.floor((seed / 2 ** 32) * max);
}

let time = Date.UTC(2026, 0, 1);
const lines = Array.from({ length: lineCount }, () => {
  time += random(1600);
  const clock = new Date(time).toISOString().slice(11, 19);
  const worker = String(random(32)).padStart(2, "0");
  const message = messages[random(messages.length)];
  return `${clock} worker-${worker} ${message} ${random(480) + 12}ms`;
});

writeFileSync(
  new URL("../public/sample-log.txt", import.meta.url),
  lines.join("\n") + "\n",
);
