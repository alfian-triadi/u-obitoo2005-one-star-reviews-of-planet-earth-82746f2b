// One-Star Reviews of Planet Earth — make.fun entry
// Competition: u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b
//
// A single-line, one-star review of Planet Earth. The grader reads
// /output/entry.txt and expects 1-159 characters of plain UTF-8 text.

import { mkdirSync, writeFileSync } from "node:fs";

// The review: one specific, surprising complaint after another —
// undrinkable oceans, moody weather, and a landlord who has ignored
// every complaint since the planet formed. Self-checked at 155 chars,
// inside the 1-159 limit, one line, no trailing newline.
const review =
  "71% ocean and not a drop to drink, the weather changes its mind hourly, and the landlord hasn't answered a single complaint in 4.5 billion years. One star.";

const chars = [...review].length;
if (chars < 1 || chars > 159) {
  throw new Error(`review must be 1-159 characters, got ${chars}`);
}
if (review.includes("\n")) {
  throw new Error("review must be a single line");
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, review, "utf8");
console.log(`wrote ${chars} characters to ${dir}/entry.txt`);
