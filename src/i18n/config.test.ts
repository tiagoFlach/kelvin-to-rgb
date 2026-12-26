import { describe, expect, it } from "vitest";
import { format, localePath, locales, matchLocale, messages } from "./config";
import { contents } from "./content";

type Tree = { [key: string]: string | Tree };

function keys(tree: Tree, prefix = ""): string[] {
  return Object.entries(tree).flatMap(([key, value]) =>
    typeof value === "string"
      ? [prefix + key]
      : keys(value, `${prefix}${key}.`),
  );
}

function placeholders(tree: Tree): Record<string, string[]> {
  const result: Record<string, string[]> = {};
  const walk = (node: Tree, prefix: string) => {
    for (const [key, value] of Object.entries(node)) {
      if (typeof value === "string") {
        result[prefix + key] = (value.match(/\{\w+\}/g) ?? []).sort();
      } else {
        walk(value, `${prefix}${key}.`);
      }
    }
  };
  walk(tree, "");
  return result;
}

describe.each([
  ["messages", messages],
  ["content", contents],
])("translations: %s", (_name, texts) => {
  const english = texts.en as unknown as Tree;

  it.each(locales)("%s has every key, none empty", (locale) => {
    const tree = texts[locale] as unknown as Tree;
    expect(keys(tree).sort()).toEqual(keys(english).sort());
    for (const key of keys(tree)) {
      const value = key
        .split(".")
        .reduce<string | Tree>((node, part) => (node as Tree)[part], tree);
      expect(value, key).not.toBe("");
    }
  });

  it.each(locales)("%s keeps the same placeholders", (locale) => {
    expect(placeholders(texts[locale] as unknown as Tree)).toEqual(
      placeholders(english),
    );
  });
});

describe("matchLocale", () => {
  it("matches the base language", () => {
    expect(matchLocale(["pt-BR", "en-US"])).toBe("pt");
    expect(matchLocale(["de-AT"])).toBe("de");
  });

  it("skips unsupported languages", () => {
    expect(matchLocale(["ja-JP", "fr-CA"])).toBe("fr");
  });

  it("falls back to English", () => {
    expect(matchLocale([])).toBe("en");
    expect(matchLocale(["ja"])).toBe("en");
  });
});

describe("localePath", () => {
  it("keeps the default language at the root", () => {
    expect(localePath("en")).toBe("/");
    expect(localePath("pt")).toBe("/pt/");
  });
});

describe("format", () => {
  it("replaces placeholders", () => {
    expect(format("From {min} K to {max} K", { min: 1000, max: 15000 })).toBe(
      "From 1000 K to 15000 K",
    );
  });

  it("keeps unknown placeholders", () => {
    expect(format("Use {value}")).toBe("Use {value}");
  });
});
