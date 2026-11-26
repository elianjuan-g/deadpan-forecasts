import { mkdirSync, writeFileSync } from "node:fs";

const FORECAST =
  "In Vostermere, the sun rose twenty minutes late this morning after a paperwork delay at the horizon office.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORECAST, "utf8");
