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
};

/** Gradient of the colors between `min` and `max` Kelvin, and its source. */
export function Spectrum({ min, max, step }: SpectrumProps) {
  const spectre = getSpectre(min, max, step);
  const { messages, format } = useI18n();
  const t = messages.spectrum;
  const range = format(t.range, { min, max });

  return (
    <Card className="py-3 sm:py-6">
      <CardHeader className="px-3 sm:px-6">
        <CardTitle className="text-xl">{t.title}</CardTitle>
        <CardDescription>{range}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col space-y-1 px-3 sm:px-6">
        <div
          className="h-32 rounded-lg border shadow-sm"
          role="img"
          aria-label={`${t.title}: ${range}`}
          style={{
            backgroundImage: `linear-gradient(to right, ${spectre.join(", ")})`,
          }}
        ></div>
        <div className="text-muted-foreground flex justify-between px-1 text-xs tabular-nums sm:text-sm">
          <span>{min} K</span>
          <span>{max} K</span>
        </div>
      </CardContent>
      <CardFooter className="justify-end px-3 sm:px-6">
        <span className="text-right text-sm">
          {t.algorithm}:{" "}
          <Link
            className="text-blue-500 hover:underline"
            href="https://tannerhelland.com/2012/09/18/convert-temperature-rgb-algorithm-code.html"
          >
            Tanner Helland
          </Link>
        </span>
      </CardFooter>
    </Card>
  );
}
