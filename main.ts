// One Packet, One Genius Upgrade — entry program.
//
// Writes a single vivid sentence to /output/entry.txt: the one upgrade
// that turns a packet of instant noodles into a restaurant-grade bowl.
// The sentence is my own original writing; the program only validates
// it against the gate (1-180 chars, exactly one sentence) and writes it.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry is fixed text, not generated at run time: the program is
// deterministic, reads nothing from the network or the environment, and
// always writes exactly this one sentence.
const ENTRY =
  "Bloom the seasoning in sizzling chilli oil, whisk in a spoonful of peanut butter, and finish with a jammy six-minute egg for a silky, smoky, restaurant-grade bowl.";

// Gate check: 1-180 characters, one sentence, not only whitespace.
const trimmed = ENTRY.trim();
if (trimmed.length < 1 || trimmed.length > 180) {
  throw new Error(`entry is ${trimmed.length} chars, must be 1-180`);
}
const sentences = trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length !== 1) {
  throw new Error(`entry must be exactly one sentence, got ${sentences.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${trimmed.length} chars to /output/entry.txt`);
