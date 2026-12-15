import { normalize } from "../herbs/lib/normalize";
import { MEXICAN_HERB_TEXT, type MexicanHerb } from "./data";

/**
 * Filters Mexican herbs by name (also the English and Spanish names, so "epazote" or
 * "oregano" works on every language), scientific name, or anything in the herb's text,
 * such as a dish ("beans") or a use ("tea"). Name matches come first.
 */
export function searchMexicanHerbs(herbs: MexicanHerb[], query: string): MexicanHerb[] {
  const q = normalize(query);
  if (!q) return herbs;
  const match = (text: string | undefined) => text !== undefined && normalize(text).includes(q);

  const byName: MexicanHerb[] = [];
  const byText: MexicanHerb[] = [];
  for (const herb of herbs) {
    const names = [herb.name, MEXICAN_HERB_TEXT.en[herb.id].name, MEXICAN_HERB_TEXT.es[herb.id].name, herb.scientificName];
    if (names.some(match)) {
      byName.push(herb);
      continue;
    }
    const text = [
      herb.whatItIs,
      herb.benefitsIntro,
      ...herb.benefits,
      ...(herb.familyUses ?? []),
      ...(herb.howToUse ?? []),
      ...herb.cautions,
    ];
    if (text.some(match)) byText.push(herb);
  }
  return [...byName, ...byText];
}
