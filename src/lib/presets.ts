import type { Messages } from "@/i18n/messages/en";
import { getHexFromTemperature, getRgbFromTemperature } from "@/lib/functions";

export type PresetId = keyof Messages["presets"]["items"];
const infinityKelvin: number = 99_999_999_999_999_999_999_999_999_999_999_999_999_999_999;

class Preset {
  constructor(
    /** Key of the preset's name in the translations (presets.items). */
    public id: PresetId,
    public value: number | null,
    public value_min: number | null,
    public value_max: number | null,
    public category: string = "default",
  ) {
    if (!value && value_min && value_max) {
      this.value = (value_min + value_max) / 2;
    }
  }

  getRange(): number[] {
    if (this.value_min && this.value_max) {
      return [this.value_min, this.value_max];
    }
    return [];
  }

  getRangeString(): string {
    if (this.value_min && this.value_max) {
      return `${this.value_min}–${this.value_max} K`;
    }
    return `${this.getValue()} K`;
  }

  getValue(): number | string | null {
    if (this.value === infinityKelvin) {
      return "∞";
    }
    return this.value;
  }

  getColorRgb(): { r: number; g: number; b: number } | null {
    if (!this.value) {
      return null;
    }
    return getRgbFromTemperature(this.value);
  }

  getColorHex(): string | null {
    if (!this.value) {
      return null;
    }
    return getHexFromTemperature(this.value);
  }
}

export const presets: Preset[] = [
  new Preset("draperPoint", 798, null, null),
  new Preset("heatingElements", 1_000, null, null),
  new Preset("matchFlame", 1700, null, null),
  new Preset("lowPressureSodium", 1_700, null, null, "lamps"),
  new Preset("candleFlame", 1_850, null, null),
  new Preset("highPressureSodium", 2_200, null, null, "lamps"),
  new Preset("softWhiteIncandescent", 2_500, null, null, "lamps"),
  new Preset("softWhiteCfl", 2_700, null, null, "lamps"),
  new Preset("warmWhiteCfl", 3_000, null, null, "lamps"),
  new Preset("studioLamps", 3_200, null, null, "lamps"),
  new Preset("photofloods", 3_200, null, null, "lamps"),
  new Preset("studioCp", 3_350, null, null, "lamps"),
  new Preset("horizonDaylight", 5_000, null, null, "nature"),
  new Preset("daylight", 5_000, null, null, "nature"),
  new Preset("overcast", 5_000, null, null, "nature"),
  new Preset("ledScreen", null, 3_000, 6_500, "screen"),
  new Preset("lcdCrtScreen", null, 6_500, 9_500, "screen"),
  new Preset("polewardSky", null, 15_000, 27_000, "sky"),
  new Preset("upperLimit", infinityKelvin, null, null),
];
