import { describe, expect, it } from "vitest";
import {
  applyBrightnessToRgb,
  getHexFromRgb,
  getHexFromTemperature,
  getHslFromRgb,
  getReadableTextColor,
  getRgbFromTemperature,
  getSpectre,
  MAX_KELVIN,
  MIN_KELVIN,
} from "./functions";

describe("getRgbFromTemperature", () => {
  it.each([
    [1000, { r: 255, g: 68, b: 0 }],
    [1850, { r: 255, g: 129, b: 0 }],
    [2700, { r: 255, g: 167, b: 87 }],
    [6500, { r: 255, g: 254, b: 250 }],
    [15000, { r: 181, g: 205, b: 255 }],
  ])("converts %i K", (kelvin, expected) => {
    expect(getRgbFromTemperature(kelvin)).toEqual(expected);
  });

  it("is white-ish just above 6600 K", () => {
    const { r, g, b } = getRgbFromTemperature(6700);
    expect(r).toBeGreaterThan(250);
    expect(g).toBeGreaterThan(245);
    expect(b).toBe(255);
  });

  it("clamps values outside the valid range", () => {
    expect(getRgbFromTemperature(0)).toEqual(getRgbFromTemperature(MIN_KELVIN));
    expect(getRgbFromTemperature(1e50)).toEqual(
      getRgbFromTemperature(MAX_KELVIN),
    );
  });

  it("gets bluer as temperature rises", () => {
    let previous = getRgbFromTemperature(MIN_KELVIN).b;
    for (let k = MIN_KELVIN + 500; k <= MAX_KELVIN; k += 500) {
      const { b } = getRgbFromTemperature(k);
      expect(b).toBeGreaterThanOrEqual(previous);
      previous = b;
    }
  });

  it("always returns integer channels between 0 and 255", () => {
    for (let k = MIN_KELVIN; k <= MAX_KELVIN; k += 100) {
      for (const channel of Object.values(getRgbFromTemperature(k))) {
        expect(Number.isInteger(channel)).toBe(true);
        expect(channel).toBeGreaterThanOrEqual(0);
        expect(channel).toBeLessThanOrEqual(255);
      }
    }
  });
});

describe("applyBrightnessToRgb", () => {
  const color = { r: 200, g: 100, b: 0 };

  it("keeps the color at 100%", () => {
    expect(applyBrightnessToRgb(color, 100)).toEqual(color);
  });

  it("scales towards black below 100%", () => {
    expect(applyBrightnessToRgb(color, 50)).toEqual({ r: 100, g: 50, b: 0 });
    expect(applyBrightnessToRgb(color, 0)).toEqual({ r: 0, g: 0, b: 0 });
  });

  it("mixes towards white above 100%", () => {
    expect(applyBrightnessToRgb(color, 150)).toEqual({
      r: 228,
      g: 178,
      b: 128,
    });
    expect(applyBrightnessToRgb(color, 200)).toEqual({
      r: 255,
      g: 255,
      b: 255,
    });
  });

  it("clamps the brightness to 0-200%", () => {
    expect(applyBrightnessToRgb(color, -10)).toEqual({ r: 0, g: 0, b: 0 });
    expect(applyBrightnessToRgb(color, 999)).toEqual({
      r: 255,
      g: 255,
      b: 255,
    });
  });
});

describe("getHexFromRgb", () => {
  it("pads single digit channels", () => {
    expect(getHexFromRgb({ r: 0, g: 10, b: 255 })).toBe("#000aff");
  });

  it("matches the temperature helper", () => {
    expect(getHexFromTemperature(6500)).toBe("#fffefa");
  });
});

describe("getHslFromRgb", () => {
  it.each([
    [
      { r: 255, g: 0, b: 0 },
      { h: 0, s: 100, l: 50 },
    ],
    [
      { r: 0, g: 255, b: 0 },
      { h: 120, s: 100, l: 50 },
    ],
    [
      { r: 0, g: 0, b: 255 },
      { h: 240, s: 100, l: 50 },
    ],
    [
      { r: 255, g: 255, b: 255 },
      { h: 0, s: 0, l: 100 },
    ],
    [
      { r: 0, g: 0, b: 0 },
      { h: 0, s: 0, l: 0 },
    ],
  ])("converts %o", (rgb, expected) => {
    expect(getHslFromRgb(rgb)).toEqual(expected);
  });

  it("does not mutate its argument", () => {
    const rgb = { r: 255, g: 128, b: 0 };
    getHslFromRgb(rgb);
    expect(rgb).toEqual({ r: 255, g: 128, b: 0 });
  });
});

describe("getReadableTextColor", () => {
  it.each([
    [{ r: 255, g: 254, b: 250 }, "#000000"],
    [{ r: 255, g: 68, b: 0 }, "#000000"],
    [{ r: 60, g: 30, b: 0 }, "#ffffff"],
    [{ r: 0, g: 0, b: 0 }, "#ffffff"],
  ])("picks the text color for %o", (rgb, expected) => {
    expect(getReadableTextColor(rgb)).toBe(expected);
  });
});

describe("getSpectre", () => {
  it("returns one color per step, inclusive", () => {
    const spectre = getSpectre(1000, 2000, 500);
    expect(spectre).toHaveLength(3);
    expect(spectre[0]).toBe("rgb(255, 68, 0)");
  });
});
