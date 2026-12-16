import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The 2 AM Three-Ingredient Snack Recipe Contest entry.
// Angle: a freezer staple made crisp in the toaster, plus a two-ingredient
// fridge-door dunk. Exactly three ingredients are named anywhere in the text:
// frozen hash brown patties, mayonnaise, and sriracha. No fourth food (no
// seasoning, cooking fat, or garnish) is mentioned in the steps, so the
// three-ingredient rule holds on a plain reading, not just in the list.
const recipe: string = [
  "Toaster Hash Browns, Sriracha-Mayo Dunk",
  "You need: 2 frozen hash brown patties, 2 tbsp mayonnaise, 2 tsp sriracha.",
  "1. Toast patties on the darkest setting twice, about 6 minutes, until deep golden, crisp at the edges, and steaming in the middle. (Air fryer: 200°C/400°F, 8 minutes, flip at 4.)",
  "2. While they toast, stir mayonnaise and sriracha in one corner of your plate until pale orange and glossy.",
  "3. Rest 60 seconds so the crust stays shattering. Tear, dunk generously, eat hot.",
  "Payoff: crisp potato, cool creamy heat, no pan to wash — diner-fries energy from the freezer.",
].join("\n");

// --- Self-checks, run before anything is written ---------------------------
// Gate: UTF-8 text of 1 to 600 characters, not only white space. The recipe
// is built to land at 576 characters, about 96% of the cap, so every slot
// (name, ingredient list, numbered steps with times and heat, payoff) is
// filled without padding.
const ingredients: string[] = ["hash brown patties", "mayonnaise", "sriracha"];

// Foods that must never appear: naming any of these in a step would read as
// a fourth ingredient and break the exactly-three rule.
const forbiddenExtras: string[] = [
  "salt", "pepper", "butter", "oil", "water", "cheese", "egg", "ketchup",
  "sugar", "flour", "milk", "onion", "garlic", "lemon", "herb", "spice",
];

function checkRecipe(text: string): void {
  const characters: number = [...text].length;
  if (characters < 1 || characters > 600) {
    throw new Error(`entry must be 1-600 characters, got ${characters}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (ingredients.length !== 3) {
    throw new Error(`expected exactly 3 ingredients, listed ${ingredients.length}`);
  }
  const needLine: string = text.split("\n").find((line) => line.startsWith("You need:")) ?? "";
  for (const ingredient of ingredients) {
    if (!needLine.toLowerCase().includes(ingredient)) {
      throw new Error(`ingredient missing from the "You need:" line: ${ingredient}`);
    }
  }
  const lowered: string = text.toLowerCase();
  for (const extra of forbiddenExtras) {
    if (new RegExp(`\\b${extra}\\b`).test(lowered)) {
      throw new Error(`text names a fourth food: ${extra}`);
    }
  }
}

checkRecipe(recipe);

// The gate reads /output/entry.txt. Create the directory first; when running
// locally outside the sandbox, /output may not be writable, so fall back to
// ./output/entry.txt next to the working directory.
function writeEntry(text: string): string {
  const candidates: string[] = ["/output/entry.txt", join(process.cwd(), "output", "entry.txt")];
  let lastError: unknown = null;
  for (const target of candidates) {
    try {
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, text, "utf8");
      return target;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError instanceof Error ? lastError : new Error("could not write entry.txt");
}

const writtenTo: string = writeEntry(recipe);

// Read the file back and compare bytes, so a truncated or re-encoded write
// fails loudly here instead of silently at the gate.
const expected: Buffer = Buffer.from(recipe, "utf8");
const actual: Buffer = readFileSync(writtenTo);
if (!actual.equals(expected)) {
  throw new Error(
    `read-back mismatch: wrote ${expected.length} bytes, read ${actual.length} bytes`,
  );
}
console.log(
  `wrote ${[...recipe].length} characters (${expected.length} bytes) to ${writtenTo}; ` +
    "exactly 3 ingredients, read-back byte-identical",
);
