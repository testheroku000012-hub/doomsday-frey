// The End Is Nigh: Funniest Doomsday Prediction
// Writes one line to /output/entry.txt: a specific end-of-the-world date
// plus a short funny reason, tied together as one idea (Pi Day + pi).
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "March 14, 2033: on Pi Day, mathematicians finally calculate pi exactly, the universe runs out of digits, and reality crashes mid-slice.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
