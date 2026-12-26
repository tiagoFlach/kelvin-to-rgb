"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { presets } from "@/lib/presets";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/i18n-provider";

type PresetListProps = {
  onSelect: (kelvin: number) => void;
  /** Current temperature, used to highlight the matching presets. */
  current?: number;
};

/** Common light sources and their color temperature. */
export function PresetList({ onSelect, current }: PresetListProps) {
  const { messages, format } = useI18n();
  const t = messages.presets;

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2>{t.title}</h2>
        </CardTitle>
        <CardDescription>{t.description}</CardDescription>
      </CardHeader>
      <CardContent className="gap-x-8 md:columns-2">
        {presets.map((preset) => {
          const isCurrent = preset.value === current;

          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => preset.value && onSelect(preset.value)}
              aria-pressed={isCurrent}
              title={format(t.use, { value: preset.getRangeString() })}
              className={cn(
                "group hover:bg-muted/60 focus-visible:ring-ring -mx-2 flex w-[calc(100%+1rem)] cursor-pointer break-inside-avoid items-center gap-3 rounded-md p-2 text-left transition-colors outline-none focus-visible:ring-2 focus-visible:ring-inset",
                isCurrent && "bg-muted hover:bg-muted",
              )}
            >
              <span
                className="border-foreground/15 size-9 shrink-0 rounded-full border"
                style={{ backgroundColor: `${preset.getColorHex()}` }}
              ></span>
              <span className="min-w-19 flex-1 text-sm wrap-break-word hyphens-auto">
                {t.items[preset.id]}
              </span>
              <span className="text-muted-foreground text-right text-sm tabular-nums sm:whitespace-nowrap">
                {/* Keep the unit with its number when the range wraps. */}
                {preset.getRangeString().replace(" ", "\u00a0")}
              </span>
              <ArrowRight
                aria-hidden="true"
                className="text-muted-foreground group-hover:text-foreground size-4 shrink-0 transition duration-200 ease-out motion-safe:group-hover:translate-x-0.5"
              />
            </button>
          );
        })}
      </CardContent>
      <CardFooter className="justify-end">
        <span className="text-right text-sm">
          {t.source}:{" "}
          <Link
            className="underline underline-offset-4 hover:no-underline"
            href="https://en.wikipedia.org/wiki/Color_temperature#Categorizing_different_lighting"
          >
            Wikipedia
          </Link>
        </span>
      </CardFooter>
    </Card>
  );
}
