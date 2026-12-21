// Santa's Late Delivery Excuse — make.fun entry.
//
// The excuse has to sound like Santa at a door, parcel in hand,
// explaining himself to someone who stopped expecting him. The
// modern gig-economy register does the work: the reindeer have
// unionised, and Rudolph — the one employee Santa cannot replace,
// because only his nose works in fog — now charges surge pricing
// after midnight. That makes the lateness a labour dispute Santa
// lost, which is funnier than weather, because weather is the
// excuse everyone already expects from him.
//
// "Sorry I'm late" keeps it in Santa's voice, apologetic and
// doorstep-sized, before the punchline reframes the whole sleigh
// as a ride-share with antlers. One line, one sweep, no props.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

// Revised: "now" sells that this is a new policy Santa is still
// bitter about, not an old arrangement he agreed to.
const entry =
  "Sorry I'm late - the reindeer unionised, and Rudolph now " +
  "charges surge pricing after midnight.";

// Gate: UTF-8 text of 1 to 140 characters, a single line.
if (entry.length < 1 || entry.length > 140) {
  throw new Error("Entry must be 1-140 chars, got " + entry.length);
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be only white space");
}
if (entry.indexOf("\n") !== -1) {
  throw new Error("Entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { mode: 0o644 });
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) {
  throw new Error("Verification failed: /output/entry.txt mismatch");
}
console.log("OK: entry written (" + entry.length + " chars).");
