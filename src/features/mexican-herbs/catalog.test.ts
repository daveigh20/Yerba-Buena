import { describe, expect, it } from "vitest";
import { getMexicanHerbs } from "./catalog";
import { MEXICAN_HERB_IDS, MEXICAN_HERB_TEXT } from "./data";

describe("Mexican herbs", () => {
  it("has epazote, pápalo, hoja santa, and Mexican oregano", () => {
    expect(getMexicanHerbs("en").map((h) => h.id)).toEqual(["epazote", "papalo", "hoja-santa", "mexican-oregano"]);
  });

  it("gives every herb benefits, uses, and cautions in every language, line for line", () => {
    for (const lang of ["en", "es", "ja", "zh"] as const) {
      for (const id of MEXICAN_HERB_IDS) {
        const en = MEXICAN_HERB_TEXT.en[id];
        const text = MEXICAN_HERB_TEXT[lang][id];
        const where = `${lang} ${id}`;
        expect(text.name && text.whatItIs, where).toBeTruthy();
        expect(Boolean(text.benefitsIntro), where).toBe(Boolean(en.benefitsIntro));
        expect(text.benefits, where).toHaveLength(en.benefits.length);
        expect(text.familyUses?.length, where).toBe(en.familyUses?.length);
        expect(text.howToUse?.length, where).toBe(en.howToUse?.length);
        expect(Boolean(text.familyUses || text.howToUse), where).toBe(true);
        expect(text.cautions, where).toHaveLength(en.cautions.length);
        expect(text.cautions.length, where).toBeGreaterThan(0);
      }
    }
  });
});
