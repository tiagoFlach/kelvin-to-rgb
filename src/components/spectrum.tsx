"use client";

import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getSpectre } from "@/lib/functions";
import { useI18n } from "@/i18n/i18n-provider";

type SpectrumProps = {
  min: number;
  max: number;
  step: number;
  /** Current temperature, marked on the gradient. */
  current: number;
};

/** Gradient of the colors between `min` and `max` Kelvin, and its source. */
export function Spectrum({ min, max, step, current }: SpectrumProps) {
  const spectre = getSpectre(min, max, step);
  const { messages, format } = useI18n();
  const t = messages.spectrum;
  const range = format(t.range, { min, max });

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2>{t.title}</h2>
        </CardTitle>
        <CardDescription>{range}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-1">
        <div
          className="relative h-32 overflow-hidden rounded-lg border"
          role="img"
          aria-label={`${t.title}: ${range}`}
          style={{
            backgroundImage: `linear-gradient(to right, ${spectre.join(", ")})`,
          }}
        >
          <div
            className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-black"
            style={{ left: `${((current - min) / (max - min)) * 100}%` }}
          ></div>
        </div>
        <div className="text-muted-foreground flex justify-between px-1 text-xs tabular-nums sm:text-sm">
          <span>{min} K</span>
          <span>{max} K</span>
        </div>
      </CardContent>
      <CardFooter className="justify-end">
        <span className="text-right text-sm">
          {t.algorithm}:{" "}
          <Link
            className="underline underline-offset-4 hover:no-underline"
            href="https://tannerhelland.com/2012/09/18/convert-temperature-rgb-algorithm-code.html"
          >
            Tanner Helland
          </Link>
        </span>
      </CardFooter>
    </Card>
  );
}
