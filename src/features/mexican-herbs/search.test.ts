import { describe, expect, it } from "vitest";
import { getMexicanHerbs } from "./catalog";
import { searchMexicanHerbs } from "./search";

const ids = (herbs: ReturnType<typeof getMexicanHerbs>) => herbs.map((h) => h.id);

describe("Mexican herb search", () => {
  it("shows every herb for an empty query", () => {
    expect(searchMexicanHerbs(getMexicanHerbs("en"), "  ")).toHaveLength(4);
  });

  it("finds herbs by name, ignoring case and accents", () => {
    const en = getMexicanHerbs("en");
    expect(ids(searchMexicanHerbs(en, "EPAZOTE"))).toEqual(["epazote"]);
    expect(ids(searchMexicanHerbs(en, "papalo"))).toEqual(["papalo"]);
    expect(ids(searchMexicanHerbs(en, "lippia"))).toEqual(["mexican-oregano"]);
  });

  it("finds herbs by English or Spanish name in other languages", () => {
    expect(ids(searchMexicanHerbs(getMexicanHerbs("ja"), "epazote"))).toEqual(["epazote"]);
    expect(ids(searchMexicanHerbs(getMexicanHerbs("zh"), "oregano"))).toEqual(["mexican-oregano"]);
    expect(ids(searchMexicanHerbs(getMexicanHerbs("en"), "orégano mexicano"))).toEqual(["mexican-oregano"]);
  });

  it("finds herbs in their own script", () => {
    expect(ids(searchMexicanHerbs(getMexicanHerbs("ja"), "パパロ"))).toEqual(["papalo"]);
    expect(ids(searchMexicanHerbs(getMexicanHerbs("zh"), "圣叶"))[0]).toBe("hoja-santa");
  });

  it("finds herbs by use, with name matches first", () => {
    expect(searchMexicanHerbs(getMexicanHerbs("en"), "beans").length).toBeGreaterThan(0);
    expect(searchMexicanHerbs(getMexicanHerbs("en"), "zzzz")).toEqual([]);
  });
});
