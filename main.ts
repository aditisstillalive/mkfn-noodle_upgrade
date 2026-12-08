// mkfn-noodle_upgrade: writes one vivid sentence naming the best real instant-noodle upgrade.
// Gate: /output/entry.txt, UTF-8, 1..180 characters. Must be kitchen-real, chef-respectable, sensory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 180;

// Pass 1 shortlist: tricks past the obvious egg / cheese / chili oil.
const CANDIDATES: string[] = [
  // mayu: black garlic oil, the Kumamoto ramen-shop finish
  // Pass 2: slow-fry is the real mayu technique; Kumamoto names the source; sound, colour, aroma, taste, texture all present.
  // Review fix: neutral oil takes the char, sesame oil only as a finish (it burns bitter); named quantity.
  "Black garlic mayu: char 4 sliced cloves in neutral oil, finish with sesame oil, and hiss it over piping-hot broth for smoky aroma, bittersweet bite and springy, glossy noodles.",
  // bloom the seasoning packet in fat before adding water
  "Toast the seasoning packet in sizzling butter with a crushed garlic clove before the water goes in, and the broth turns nutty, deep amber and twice as savory.",
  // miso-butter finish
  "Whisk a spoon of white miso and a knob of cold butter into the broth off the heat, and it turns glossy, sweet-salty and silky enough to cling to every noodle.",
  // tahini dan dan
  "Stir tahini, black vinegar and the packet's chili into a splash of the cooking water for a nutty, tangy, numbing sauce the noodles soak up like dan dan.",
  // dashi base
  "Cook the noodles in a quick kombu-and-bonito dashi instead of water, and the smoky, oceanic broth makes the packet taste like it came from a Tokyo counter.",
];

const PICK = 0;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const entry = CANDIDATES[PICK].trim();
if (entry.length < 1 || [...entry].length > LIMIT) throw new Error(`length ${[...entry].length} > ${LIMIT}`);
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`${[...entry].length} chars: ${entry}`);
