import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";

const today = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Chicago",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
}).format(new Date());

const date = process.argv[2] ?? today;

if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
  console.error("Expected date format: YYYY-MM-DD");
  process.exit(1);
}

const directory = `exercises/${date.replaceAll("-", "/")}`;

if (!existsSync(directory)) {
  console.error(`No exercises found in ${directory}`);
  process.exit(1);
}

const result = spawnSync(
  process.execPath,
  ["--test", `${directory}/**/*.test.js`],
  { stdio: "inherit" },
);

process.exit(result.status ?? 1);
