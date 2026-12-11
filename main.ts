import { mkdirSync, writeFileSync } from "node:fs";

const LETTER = [
  "Dan,",
  "",
  "I read your text three times. I know that hot, sinking hour of refreshing the balance as if it might change back. I spent mine on a couch. My first week, I sent $140 to an address with one wrong character. Too embarrassed to tell anyone, I bought a coin a stranger was hyping that same night, to win it back. By morning I was down $300 more.",
  "",
  "Here's the one thing I know: the first mistake was an accident. The second was me trying not to feel the first. Tonight, don't touch anything. Close the app.",
  "",
  "You told someone, which I never did. Whatever your number is, I lost more than that and I'm still here, still buying coffee. Tomorrow it's on me, and we'll go through it together.",
  "",
  "Ben",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LETTER, "utf8");
