// Name the Robot Band — one name for a band made of robots.
// make.fun entry for
// u-motasimfuad-name-the-robot-band-1ffc6a74.
// Writes the name, one line, to /output/entry.txt.
//
// The name works because it is a band name and a robot joke at
// once: DJ Roomba and the Dust Bunnies is a band whose lead
// singer cleans the venue while the show is on, and whose fans
// are literally dust. The show never ends — it just gets
// vacuumed up.

import { mkdirSync, writeFileSync } from "node:fs";

const bandName = "DJ Roomba and the Dust Bunnies";

const MAX = 200;

if (bandName.length < 1 || bandName.length > MAX) {
  throw new Error(`band name must be 1-${MAX} characters; got ${bandName.length}`);
}
if (bandName.includes("\n") || bandName.trim().length === 0) {
  throw new Error("band name must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", bandName, "utf8");
console.log(`wrote /output/entry.txt (${bandName.length} characters)`);
console.log(bandName);
