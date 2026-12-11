// The 3-Ingredient Home Recipe That Tastes Expensive
// Chosen line: mushrooms seared undisturbed, basted in browned butter with
// thyme. It beats the gnocchi entry (same butter technique, but mushrooms
// caramelise deeper and the "steakhouse" payoff is a bigger fine-dining
// claim) and the chicken-thighs entry (simpler, cheaper, no overnight wait).
// Three exact ingredients + one exact trick (browned-butter basting), so the
// line is specific, cookable, and reads like a steakhouse side dish.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Mushrooms, butter, thyme: sear mushrooms undisturbed till caramelised, baste in browned butter and thyme — tastes like a steakhouse, costs a fiver.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry must be 1-160 chars, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
