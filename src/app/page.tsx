"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  ArrowRight,
  Expand,
  Minus,
  Pause,
  Plus,
  RefreshCcw,
  RotateCcw,
  Shrink,
} from "lucide-react";
import Link from "next/link";
import { motion } from "motion/react";
import React, { JSX, useRef, useState } from "react";
import { Label } from "@/components/ui/label";
import {
  clamp,
  getHexFromTemperature,
  getHslFromTemperature,
  getRgbFromTemperature,
  getSpectre,
} from "@/lib/functions";
import { cn } from "@/lib/utils";
import { presets } from "./Preset";
import { useEffect, useMemo } from "react";
import { ButtonGroup } from "@/components/ui/button-group";

const minKelvin: number = 1000;
const maxKelvin: number = 15000;
const defaultKelvin: number = 6500;
const stepKelvin: number = 100;

const minBrightness: number = 0;
const maxBrightness: number = 200;
const defaultBrightness: number = 100;
const stepBrightness: number = 1;

const animationIntervalMs: number = 50;

const spectre: string[] = getSpectre(minKelvin, maxKelvin, stepKelvin);

// Slider tick labels, rounded to the nearest step
const kelvinTicks: number[] = [0, 1, 2, 3].map(
  (i) =>
    Math.round((minKelvin + ((maxKelvin - minKelvin) / 3) * i) / stepKelvin) *
    stepKelvin,
);

/**
 * Moves a value back and forth between min and max while `active` is true.
 */
function usePingPong(
  active: boolean,
  setValue: React.Dispatch<React.SetStateAction<number>>,
  min: number,
  max: number,
  step: number,
): void {
  const direction = useRef<1 | -1>(1);

  useEffect(() => {
    if (!active) return;

    const id = setInterval(() => {
      setValue((current) => {
        const value = clamp(current, min, max);
        if (value >= max) direction.current = -1;
        if (value <= min) direction.current = 1;
        return clamp(value + direction.current * step, min, max);
      });
    }, animationIntervalMs);

    return () => clearInterval(id);
  }, [active, setValue, min, max, step]);
}

export default function Home(): JSX.Element {
  const [kelvin, setKelvin] = useState(defaultKelvin);
  const [brightness, setBrightness] = useState(defaultBrightness);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isAnimatingKelvin, setIsAnimatingKelvin] = useState(false);
  const [isAnimatingBrightness, setIsAnimatingBrightness] = useState(false);

  // The number inputs may hold out-of-range values while the user types;
  // the color is always computed from the clamped values.
  const safeKelvin = clamp(kelvin, minKelvin, maxKelvin);
  const safeBrightness = clamp(brightness, minBrightness, maxBrightness);

  usePingPong(isAnimatingKelvin, setKelvin, minKelvin, maxKelvin, stepKelvin);
  usePingPong(
    isAnimatingBrightness,
    setBrightness,
    minBrightness,
    maxBrightness,
    stepBrightness,
  );

  useEffect(() => {
    if (isExpanded) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isExpanded]);

  const { rgb, hex, hsl } = useMemo(() => {
    const rgb = getRgbFromTemperature(safeKelvin, safeBrightness);
    const hex = getHexFromTemperature(safeKelvin, safeBrightness);
    const hsl = getHslFromTemperature(safeKelvin, safeBrightness);
    return { rgb, hex, hsl };
  }, [safeKelvin, safeBrightness]);

  const handleKelvinChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setKelvin(Number(event.target.value));
  };

  const handleBrightnessChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setBrightness(Number(event.target.value));
  };

  const data: { title: string; value: string }[] = [
    {
      title: "Kelvin",
      value: `${safeKelvin} K`,
    },
    {
      title: "RGB",
      value: `(${rgb.r}, ${rgb.g}, ${rgb.b})`,
    },
    {
      title: "HEX",
      value: hex,
    },
    {
      title: "HSL",
      value: `(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`,
    },
  ];

  return (
    <div className="space-y-4">
      <Card className="py-3 sm:py-6">
        <CardContent className="flex flex-col space-y-6 px-3 sm:px-6">
          <motion.div
            layout
            transition={{ type: "tween" }}
            id="color"
            className={cn(
              "group flex items-end justify-end border p-0 shadow-sm",
              isExpanded
                ? "fixed inset-0 z-50 h-[100dvh] w-screen rounded-none"
                : "aspect-video max-h-96 w-full rounded-lg",
            )}
            style={{
              backgroundColor: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
            }}
          >
            <CardContent className={cn("p-3", isExpanded && "pr-6 pb-12")}>
              <Button
                variant="secondary"
                size="icon"
                onClick={() => setIsExpanded(!isExpanded)}
                className="rounded-full"
              >
                {isExpanded ? <Shrink /> : <Expand />}
              </Button>
            </CardContent>
          </motion.div>

          <div className="flex flex-col gap-6 space-x-0 md:flex-row">
            <div className="flex basis-3/5 flex-col gap-6">
              <div className="flex flex-col space-y-4">
                <Label htmlFor="kelvin-range">
                  Select the color temperature:
                </Label>
                <div className="flex flex-col space-y-1">
                  <Input
                    type="range"
                    id="kelvin-range"
                    min={minKelvin}
                    max={maxKelvin}
                    step={stepKelvin}
                    value={safeKelvin}
                    onChange={handleKelvinChange}
                    className="bg-muted h-2 w-full cursor-pointer appearance-none rounded-lg px-0"
                  />
                  <div className="text-muted-foreground grid grid-cols-7 px-1 text-sm">
                    <span className="col-span-1 col-start-1 text-left">
                      {kelvinTicks[0]}
                    </span>
                    <span className="col-span-1 col-start-3 -translate-x-1/7 text-center">
                      {kelvinTicks[1]}
                    </span>
                    <span className="col-span-1 col-start-5 translate-x-1/7 text-center">
                      {kelvinTicks[2]}
                    </span>
                    <span className="col-span-1 col-start-7 text-right">
                      {kelvinTicks[3]}
                    </span>
                  </div>
                </div>
                <div className="flex flex-row gap-2">
                  <ButtonGroup className="w-full">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() =>
                        setKelvin(
                          clamp(safeKelvin - stepKelvin, minKelvin, maxKelvin),
                        )
                      }
                      title="Decrease Kelvin"
                    >
                      <Minus />
                    </Button>
                    <Input
                      type="number"
                      placeholder="Kelvin"
                      aria-label="Color temperature in Kelvin"
                      min={minKelvin}
                      max={maxKelvin}
                      step={stepKelvin}
                      value={kelvin}
                      onChange={handleKelvinChange}
                      onBlur={() => setKelvin(safeKelvin)}
                      className="w-full text-center"
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() =>
                        setKelvin(
                          clamp(safeKelvin + stepKelvin, minKelvin, maxKelvin),
                        )
                      }
                      title="Increase Kelvin"
                    >
                      <Plus />
                    </Button>
                  </ButtonGroup>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => {
                      setIsAnimatingKelvin(false);
                      setKelvin(defaultKelvin);
                    }}
                    title="Reset"
                  >
                    <RotateCcw />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setIsAnimatingKelvin(!isAnimatingKelvin)}
                    title={isAnimatingKelvin ? "Stop animation" : "Animate"}
                    aria-pressed={isAnimatingKelvin}
                  >
                    {isAnimatingKelvin ? <Pause /> : <RefreshCcw />}
                  </Button>
                </div>
              </div>

              <div className="flex basis-3/5 flex-col space-y-4">
                <Label htmlFor="brightness-range">Select the brightness:</Label>
                <div className="flex flex-col space-y-1">
                  <Input
                    type="range"
                    id="brightness-range"
                    min={minBrightness}
                    max={maxBrightness}
                    step={stepBrightness}
                    value={safeBrightness}
                    onChange={handleBrightnessChange}
                    className="bg-muted h-2 w-full cursor-pointer appearance-none rounded-lg px-0"
                  />
                  <div className="text-muted-foreground grid grid-cols-5 px-1 text-sm">
                    <span className="col-span-1 col-start-1 text-left">
                      {minBrightness}
                    </span>
                    <span className="col-span-1 col-start-2 -translate-x-1/5 text-center">
                      {minBrightness + (maxBrightness - minBrightness) / 4}
                    </span>
                    <span className="col-span-1 col-start-3 text-center">
                      {minBrightness +
                        ((maxBrightness - minBrightness) / 4) * 2}
                    </span>
                    <span className="col-span-1 col-start-4 translate-x-1/5 text-center">
                      {minBrightness +
                        ((maxBrightness - minBrightness) / 4) * 3}
                    </span>
                    <span className="col-span-1 col-start-5 text-right">
                      {maxBrightness}
                    </span>
                  </div>
                </div>
                <div className="flex flex-row gap-2">
                  <ButtonGroup className="w-full">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() =>
                        setBrightness(
                          clamp(
                            safeBrightness - stepBrightness,
                            minBrightness,
                            maxBrightness,
                          ),
                        )
                      }
                      title="Decrease brightness"
                    >
                      <Minus />
                    </Button>
                    <Input
                      type="number"
                      placeholder="Brightness"
                      aria-label="Brightness in percent"
                      min={minBrightness}
                      max={maxBrightness}
                      step={stepBrightness}
                      value={brightness}
                      onChange={handleBrightnessChange}
                      onBlur={() => setBrightness(safeBrightness)}
                      className="text-center"
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() =>
                        setBrightness(
                          clamp(
                            safeBrightness + stepBrightness,
                            minBrightness,
                            maxBrightness,
                          ),
                        )
                      }
                      title="Increase brightness"
                    >
                      <Plus />
                    </Button>
                  </ButtonGroup>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => {
                      setIsAnimatingBrightness(false);
                      setBrightness(defaultBrightness);
                    }}
                    title="Reset"
                  >
                    <RotateCcw />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() =>
                      setIsAnimatingBrightness(!isAnimatingBrightness)
                    }
                    title={isAnimatingBrightness ? "Stop animation" : "Animate"}
                    aria-pressed={isAnimatingBrightness}
                  >
                    {isAnimatingBrightness ? <Pause /> : <RefreshCcw />}
                  </Button>
                </div>
              </div>
            </div>

            <div className="my-auto hidden h-32 w-0 border-l md:block"></div>

            <div className="flex basis-2/5 flex-col space-y-2">
              {data.map((item) => (
                <div key={item.title} className="flex justify-between">
                  <span>{item.title}</span>
                  <span className="text-muted-foreground">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="py-3 sm:py-6">
        <CardHeader className="mb-4 px-3 sm:px-6">
          <CardTitle className="text-xl">Presets</CardTitle>
          <CardDescription>Valores padrão</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col space-y-4 px-3 sm:px-6">
          {presets.map((preset) => (
            <div key={preset.name} className="flex flex-row space-x-4">
              <span className="my-auto flex-1">{preset.name}</span>
              <span className="text-muted-foreground my-auto w-18 flex-none text-right">
                {/* {preset.value_min} — {preset.value_max} */}
                {preset.getRangeString()}
              </span>
              <div className="flex flex-row space-x-2">
                <div
                  className="border-input my-auto size-9 rounded-md border"
                  style={{
                    backgroundColor: `${preset.getColorHex()}`,
                  }}
                ></div>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => {
                    setIsAnimatingKelvin(false);
                    setKelvin(
                      clamp(
                        preset.value ?? defaultKelvin,
                        minKelvin,
                        maxKelvin,
                      ),
                    );
                  }}
                  title={`Use ${preset.getRangeString()}`}
                  className="my-auto"
                >
                  <ArrowRight />
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
        <CardFooter className="justify-end px-3 sm:px-6">
          <span className="text-right text-sm">
            Fonte:{" "}
            <Link
              className="text-blue-500 hover:underline"
              href="https://en.wikipedia.org/wiki/Color_temperature#Categorizing_different_lighting"
            >
              Wikipedia
            </Link>
          </span>
        </CardFooter>
      </Card>

      <Card
        className="h-32"
        style={{
          backgroundImage: `linear-gradient(to right, ${spectre.join(", ")})`,
        }}
      ></Card>

      <Card>
        <CardHeader>
          <CardTitle>Espectro de Cores</CardTitle>
          <CardDescription>Origem das informações</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Fonte:</p>
          <Link
            className="text-blue-500 hover:underline"
            href="https://tannerhelland.com/2012/09/18/convert-temperature-rgb-algorithm-code.html"
          >
            tannerhelland.com
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
