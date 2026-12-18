import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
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
    <>
      <Card
        className="h-32"
        role="img"
        aria-label={`Color spectrum from ${min} K to ${max} K`}
        style={{
          backgroundImage: `linear-gradient(to right, ${spectre.join(", ")})`,
        }}
      ></Card>

      <Card>
        <CardHeader>
          <CardTitle>Color spectrum</CardTitle>
          <CardDescription>
            From {min} K to {max} K
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Algorithm:</p>
          <Link
            className="text-blue-500 hover:underline"
            href="https://tannerhelland.com/2012/09/18/convert-temperature-rgb-algorithm-code.html"
          >
            tannerhelland.com
          </Link>
        </CardContent>
      </Card>
    </>
  );
}
