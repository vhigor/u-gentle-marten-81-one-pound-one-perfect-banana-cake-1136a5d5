import { mkdirSync, writeFileSync } from "node:fs";

const text = `One-Pound Banana Cake
Need: 1 lb (454 g) flour, 1 lb (454 g) soft butter, 1 lb (454 g) caster sugar, 1 lb (454 g) shelled eggs (8-9 large), 1 lb (454 g) peeled very ripe bananas, 2 tsp baking powder, pinch of salt.
1) Heat oven 175°C/350°F; line a 23 cm loaf tin.
2) Beat butter+sugar 3-4 min till pale/fluffy; add eggs one by one.
3) Mash bananas coarse, stir in; fold in flour, baking powder, salt till just combined.
4) Level; bake 55-65 min till deep golden/springy, skewer shows moist crumbs, no wet batter. Cool 15 min.
Result: tender damp crumb, warm banana-bread aroma, caramelised banana in every slice.
Variations: A) Brown butter, cool; add 100 g toasted walnuts. B) Add 1 tsp cinnamon, 1/2 tsp nutmeg, 100 g tea-soaked raisins.
Tips: Moist — black-speckled bananas smell sweet through peel; their sugars hold moisture. Rise — room-temp butter/eggs trap air; cold eggs curdle batter. Flavour — mash coarse, never blend; banana flecks keep taste vivid.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
