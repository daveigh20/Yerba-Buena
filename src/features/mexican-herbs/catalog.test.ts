import { describe, expect, it } from "vitest";
import { getMexicanHerbs } from "./catalog";
import { MEXICAN_HERB_IDS, MEXICAN_HERB_TEXT } from "./data";

describe("Mexican herbs", () => {
  it("has epazote", () => {
    expect(getMexicanHerbs("en").map((h) => h.id)).toEqual(["epazote"]);
  });

  it("gives every herb benefits, family uses, and cautions in every language, line for line", () => {
    for (const lang of ["en", "es", "ja", "zh"] as const) {
      for (const id of MEXICAN_HERB_IDS) {
        const en = MEXICAN_HERB_TEXT.en[id];
        const text = MEXICAN_HERB_TEXT[lang][id];
        expect(text.name && text.whatItIs && text.benefitsIntro, `${lang} ${id}`).toBeTruthy();
        expect(text.benefits, `${lang} ${id}`).toHaveLength(en.benefits.length);
        expect(text.familyUses, `${lang} ${id}`).toHaveLength(en.familyUses.length);
        expect(text.cautions, `${lang} ${id}`).toHaveLength(en.cautions.length);
      }
    }
  });
});
