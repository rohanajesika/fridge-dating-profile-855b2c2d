// Your Fridge Writes Your Dating Profile — one line, written by the fridge.
// The fridge rates its human the way a dating profile would: a star rating
// up front, then the evidence from its own shelves. Kale is the man he
// wants to be, cheese is the man he is, and the emergency cake is for a
// crisis neither of them will define. That last clause is the punchline,
// so it stays at the very end of the sentence where it lands hardest.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Swipe right, fridge-rated ★★★★☆: kale for the man he wants to be, " +
  "cheese for the man he is, and emergency cake for a crisis neither of us will define.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
