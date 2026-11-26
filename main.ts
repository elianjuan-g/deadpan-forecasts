import { mkdirSync, writeFileSync } from "node:fs";

const FORECAST =
  "Quillford expects hail just after lunch, three millimetres, approved unanimously by committee, clearing by three with no further votes scheduled.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORECAST, "utf8");
