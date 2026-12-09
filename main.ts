// Out-of-Office One-Liner Showdown — one-liner entry.
//
// Setup: a real out-of-office auto-reply, the kind someone actually
// sets before walking out the door — honest about being away, warm
// about coming back, and tired of pretending email never sleeps.
// Turn: the priorities are stated out loud, in order — ducks first,
// emails second. The joke lands because it is a small, specific,
// human confession instead of a corporate template: this person
// would genuinely rather be feeding ducks, and they are not sorry.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry itself: one line, one voice — someone on holiday, at peace.
const LINE =
  "I'm out of the office feeding ducks and ignoring emails — in that order. Back Monday, slightly more human.";

// The gate the bounty seals: 1 to 120 characters of UTF-8 text,
// counted the way the sealed scorer counts them (the em dash is
// one character, not three bytes). Fail fast instead of shipping
// a line the gate would refuse.
const MAX_CHARS = 120;
if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-${MAX_CHARS}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
