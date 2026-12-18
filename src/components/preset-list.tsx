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

type PresetListProps = {
  onSelect: (kelvin: number) => void;
};

/** Common light sources and their color temperature. */
export function PresetList({ onSelect }: PresetListProps) {
  return (
    <Card className="py-3 sm:py-6">
      <CardHeader className="mb-4 px-3 sm:px-6">
        <CardTitle className="text-xl">Presets</CardTitle>
        <CardDescription>
          Color temperature of common light sources
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col space-y-4 px-3 sm:px-6">
        {presets.map((preset) => (
          <div key={preset.name} className="flex flex-row space-x-4">
            <span className="my-auto flex-1">{preset.name}</span>
            <span className="text-muted-foreground my-auto w-18 flex-none text-right">
              {preset.getRangeString()}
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
          Source:{" "}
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
