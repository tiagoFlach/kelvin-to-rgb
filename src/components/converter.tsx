"use client";

import { JSX, useMemo, useState } from "react";
import { ColorPreview } from "@/components/color-preview";
import { ColorValues } from "@/components/color-values";
import { PresetList } from "@/components/preset-list";
import { SliderControl } from "@/components/slider-control";
import { Spectrum } from "@/components/spectrum";
import { Card, CardContent } from "@/components/ui/card";
import {
  clamp,
  getHexFromRgb,
  getHexFromTemperature,
  getHslFromRgb,
  getRgbFromTemperature,
  getSpectre,
} from "@/lib/functions";
import { useI18n } from "@/i18n/i18n-provider";

const kelvin = { min: 1000, max: 15000, default: 6500, step: 100 };
const brightness = { min: 0, max: 200, default: 100, step: 1 };

// Slider tick labels, rounded to the nearest step
const kelvinTicks: number[] = [0, 1, 2, 3].map(
  (i) =>
    Math.round(
      (kelvin.min + ((kelvin.max - kelvin.min) / 3) * i) / kelvin.step,
    ) * kelvin.step,
);
const brightnessTicks: number[] = [0, 50, 100, 150, 200];

const kelvinColors = getSpectre(kelvin.min, kelvin.max, 500);

/** The interactive part of the page: preview, sliders, presets and spectrum. */
export function Converter(): JSX.Element {
  const t = useI18n().messages.controls;
  const [kelvinValue, setKelvinValue] = useState(kelvin.default);
  const [brightnessValue, setBrightnessValue] = useState(brightness.default);
  const [isAnimatingKelvin, setIsAnimatingKelvin] = useState(false);
  const [isAnimatingBrightness, setIsAnimatingBrightness] = useState(false);

  // The number inputs may hold out-of-range values while the user types;
  // the color is always computed from the clamped values.
  const safeKelvin = clamp(kelvinValue, kelvin.min, kelvin.max);
  const safeBrightness = clamp(brightnessValue, brightness.min, brightness.max);

  const { rgb, hex, hsl } = useMemo(() => {
    const rgb = getRgbFromTemperature(safeKelvin, safeBrightness);
    return { rgb, hex: getHexFromRgb(rgb), hsl: getHslFromRgb(rgb) };
  }, [safeKelvin, safeBrightness]);

  // The color at 100% brightness, in the middle of the brightness slider
  const pureColor = getHexFromTemperature(safeKelvin);

  const values: { title: string; value: string }[] = [
    { title: "Kelvin", value: `${safeKelvin} K` },
    { title: "RGB", value: `(${rgb.r}, ${rgb.g}, ${rgb.b})` },
    { title: "HEX", value: hex },
    { title: "HSL", value: `(${hsl.h}, ${hsl.s}%, ${hsl.l}%)` },
  ];

  const selectPreset = (value: number) => {
    setIsAnimatingKelvin(false);
    setKelvinValue(clamp(value, kelvin.min, kelvin.max));
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="flex flex-col gap-6">
          <ColorPreview rgb={rgb} label={`${safeKelvin} K`} />

          <div className="flex flex-col gap-6 md:flex-row">
            <div className="flex basis-3/5 flex-col gap-6">
              <SliderControl
                id="kelvin-range"
                label={t.kelvinLabel}
                name={t.kelvin}
                value={kelvinValue}
                setValue={setKelvinValue}
                min={kelvin.min}
                max={kelvin.max}
                step={kelvin.step}
                defaultValue={kelvin.default}
                ticks={kelvinTicks}
                trackColors={kelvinColors}
                color={pureColor}
                isAnimating={isAnimatingKelvin}
                setIsAnimating={setIsAnimatingKelvin}
              />
              <SliderControl
                id="brightness-range"
                label={t.brightnessLabel}
                name={t.brightness}
                value={brightnessValue}
                setValue={setBrightnessValue}
                min={brightness.min}
                max={brightness.max}
                step={brightness.step}
                defaultValue={brightness.default}
                ticks={brightnessTicks}
                trackColors={["#000000", pureColor, "#ffffff"]}
                color={hex}
                isAnimating={isAnimatingBrightness}
                setIsAnimating={setIsAnimatingBrightness}
              />
            </div>

            <ColorValues values={values} />
          </div>
        </CardContent>
      </Card>

      <PresetList onSelect={selectPreset} current={safeKelvin} />

      <Spectrum
        min={kelvin.min}
        max={kelvin.max}
        step={kelvin.step}
        current={safeKelvin}
      />
    </div>
  );
}
