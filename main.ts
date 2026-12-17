import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines: string[] = [
  "Crispy Chickpea & Tuna Rice Skillet",
  "One pan, shelf staples only, 15 minutes. No shopping.",
  "",
  "SERVES 1 hungry cook",
  "- 150g cooked rice",
  "- 120g canned chickpeas, drained",
  "- 80g canned tuna in oil, undrained",
  "- 1 tbsp tomato paste",
  "- 1 tsp smoked paprika",
  "- 1/2 tsp ground cumin",
  "- 1/4 tsp chilli flakes",
  "- 1 tbsp soy sauce",
  "- 1 tsp lemon juice or vinegar",
  "- Salt to taste",
  "",
  "METHOD",
  "1. Heat a dry skillet on medium-high, 2 min.",
  "2. Chickpeas in one layer: cook 4 min, shake once, until skins blister.",
  "3. Push aside. Add tuna with its oil, paste and spices. Fry 1 min until paste darkens.",
  "4. Add rice and soy sauce. Flatten, cook undisturbed 3 min on medium-high; listen for a crackle, not steam, for a crisp bottom.",
  "5. Fold once, cook 1 min. Off heat, add lemon juice and salt.",
  "",
  "PRO TIP",
  "Never drain the tuna oil or rinse the chickpeas: the oil fries the paste, and chickpea starch helps the rice crust instead of steam.",
];

const text: string = lines.join("\n") + "\n";
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`Wrote ${text.length} characters to ${join(outDir, "entry.txt")}`);
