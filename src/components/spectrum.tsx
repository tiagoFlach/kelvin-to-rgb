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

type SpectrumProps = {
  min: number;
  max: number;
  step: number;
};

/** Gradient of the colors between `min` and `max` Kelvin, and its source. */
export function Spectrum({ min, max, step }: SpectrumProps) {
  const spectre = getSpectre(min, max, step);

  return (
    <Card className="py-3 sm:py-6">
      <CardHeader className="px-3 sm:px-6">
        <CardTitle className="text-xl">Color spectrum</CardTitle>
        <CardDescription>
          From {min} K to {max} K
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col space-y-1 px-3 sm:px-6">
        <div
          className="h-32 rounded-lg border shadow-sm"
          role="img"
          aria-label={`Color spectrum from ${min} K to ${max} K`}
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
          Algorithm:{" "}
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
