// The Funniest One-Line Thing Your Laptop Said Before Dying — make.fun entry.
// Writes the single approved line (96 of 120 chars max) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  '"Tell my charger... I never really needed him. I just liked the company." — then it died at 47%.';

if (line.length > 120) throw new Error("line exceeds the 120-character gate");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
