import { mkdirSync, writeFileSync } from "node:fs";

// Inspired-by 10 ml blend at 20%: build it in layers — woody base first, then the
// amber heart, then the saffron-jasmine top; 40 drops (~2 ml concentrate) + 8 ml alcohol, macerated 3 weeks.
const entry = `DIY Baccarat Rouge 540 — inspired-by blend, 10 ml at 20%

You need: saffron absolute, jasmine absolute, amberwood accord, ambergris accord, fir balsam absolute, cedarwood oil, sugar-cane accord, ambroxan 10% dilution, oakmoss absolute, perfumer's alcohol, and a 10 ml amber glass bottle. Find absolutes and accords at perfumery suppliers such as Eden Botanicals.

Blend base first: fir balsam 5 drops, cedarwood 6, ambroxan 4, oakmoss 2, sugar cane 3. Then the heart: amberwood 7, ambergris 4. Last, the top: saffron 4, jasmine 5. That is 40 drops — about 2 ml of concentrate. Add 8 ml perfumer's alcohol, cap and shake.

Macerate 3 weeks in a cool, dark place, shaking every few days. Ready when the sharp alcohol edge has faded and the scent smells round and sweet-woody; if it still smells raw, give it one more week.

Apply 1–2 sprays on pulse points — a little goes far. Store the amber bottle upright, cool and out of sunlight; use within 12 months.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
