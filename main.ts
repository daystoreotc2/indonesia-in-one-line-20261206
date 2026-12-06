// u-rainaaprilia-indonesia-in-one-line-13ce195d:
// "Indonesia in One Line".
//
// The entry is one line in Indonesian promoting Indonesia to the
// world: a single day that climbs Bromo above a sea of clouds,
// eats satay by the roadside, and swims with turtles in Raja
// Ampat — all inside 280 characters (verified: 169). The pull
// comes from concrete pictures a reader can see, taste and stand
// in, not a stack of adjectives.
//
// The program writes that line to the grader's output directory.
// The kit's competition.yaml names the output file /output/entry.txt,
// so the program writes entry.txt and also prints the line to stdout.
// No network, no randomness, Node 22 stdlib only.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "Indonesia: pagi mendaki Bromo di atas lautan awan, siang makan sate di pinggir jalan, sore berenang bersama penyu di Raja Ampat \u2014 satu hari, seribu alasan untuk kembali.";

// Guard: the gate rejects entries over 280 characters, so fail loudly
// here rather than shipping an invalid entry.
if (TEXT.length > 280) {
  throw new Error(`entry is ${TEXT.length} chars, over the 280 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n");
console.log("wrote entry.txt");
console.log(TEXT);
