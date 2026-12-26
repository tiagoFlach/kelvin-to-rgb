"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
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
        <CardTitle>{t.title}</CardTitle>
        <CardDescription>{t.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col">
        {presets.map((preset) => (
          <div
            key={preset.id}
            className={cn(
              "hover:bg-muted/50 -mx-2 flex flex-row space-x-4 rounded-md px-2 py-2 transition-colors",
              current !== undefined &&
                preset.value === current &&
                "bg-muted hover:bg-muted",
            )}
          >
            <span className="my-auto min-w-19 flex-1 text-sm wrap-break-word hyphens-auto sm:text-base">
              {t.items[preset.id]}
            </span>
            <span className="text-muted-foreground my-auto text-right text-sm tabular-nums sm:text-base sm:whitespace-nowrap">
              {/* Keep the unit with its number when the range wraps. */}
              {preset.getRangeString().replace(" ", "\u00a0")}
            </span>
            <div className="flex flex-row space-x-2">
              <div
                className="border-input my-auto size-9 rounded-md border"
                style={{ backgroundColor: `${preset.getColorHex()}` }}
              ></div>
              <Button
                variant="outline"
                size="icon"
                onClick={() => preset.value && onSelect(preset.value)}
                title={format(t.use, { value: preset.getRangeString() })}
                className="my-auto motion-safe:hover:[&_svg]:translate-x-0.5"
              >
                <ArrowRight />
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
      <CardFooter className="justify-end">
        <span className="text-right text-sm">
          {t.source}:{" "}
          <Link
            className="text-blue-500 hover:underline"
            href="https://en.wikipedia.org/wiki/Color_temperature#Categorizing_different_lighting"
          >
            Wikipedia
          </Link>
        </span>
      </CardFooter>
    </Card>
  );
}
