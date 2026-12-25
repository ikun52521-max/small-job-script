// Entry for the make.fun bounty "Do One Small Job and Get Hired by an AI
// Company": one short script, at most 1000 characters, written to
// /output/entry.txt. The parts, in order: a company and what it sells, the
// small job it gave, the work handed in, a first score and the shift lead's
// fix request, the work again after the fix, a last score and the lead's
// last word.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `COMPANY: Puddle & Post sells same-day courier runs to bakeries: one rider, one bike, trays still warm.
JOB: "Turn these notes into tomorrow's run sheet, in time order, flag any clash: 09:10 Rye House, 2 trays; 08:40 Mill Lane, 1 tray; 09:10 Fig & Co, 3 trays; 08:05 North Oven, 4 trays."
WORK HANDED IN:
09:10 Rye House, 2 trays
08:40 Mill Lane, 1 tray
09:10 Fig & Co, 3 trays
08:05 North Oven, 4 trays
FIRST SCORE: 6/10. SHIFT LEAD: "That is my notes copied back at me, backwards. A run sheet reads top to bottom like the morning: time order, please. And where is the clash?"
WORK AGAIN:
08:05 North Oven, 4 trays
08:40 Mill Lane, 1 tray
09:10 Rye House, 2 trays — CLASH
09:10 Fig & Co, 3 trays — CLASH
Two drops, one minute, one bike: unrideable as written. Second rider for Fig & Co, or Rye House takes 09:25. Ten trays in all.
LAST SCORE: 9/10. SHIFT LEAD: "A sheet a rider could ride — you caught the clash before it caught us. Hired. First run tomorrow, 08:05 sharp; do not be the clash."
`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
