import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Content } from "@/i18n/content";
import {
  getHexFromRgb,
  getHslFromRgb,
  getRgbFromTemperature,
} from "@/lib/functions";

const temperatures: number[] = [
  1000, 1500, 2000, 2200, 2500, 2700, 3000, 3500, 4000, 4500, 5000, 5500, 6000,
  6500, 7000, 7500, 8000, 9000, 10000, 12000, 15000,
];

/** RGB, HEX and HSL of common temperatures, written in the static HTML. */
export function TemperatureTable({ content }: { content: Content["table"] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2>{content.title}</h2>
        </CardTitle>
        <CardDescription>{content.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <Table className="tabular-nums">
          <TableHeader>
            <TableRow>
              <TableHead>Kelvin</TableHead>
              <TableHead>HEX</TableHead>
              <TableHead>RGB</TableHead>
              <TableHead className="hidden sm:table-cell">HSL</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {temperatures.map((kelvin) => {
              const rgb = getRgbFromTemperature(kelvin);
              const hex = getHexFromRgb(rgb);
              const hsl = getHslFromRgb(rgb);

              return (
                <TableRow key={kelvin}>
                  <TableHead scope="row">
                    <span className="flex items-center gap-2">
                      <span
                        className="border-foreground/15 size-5 shrink-0 rounded-full border"
                        style={{ backgroundColor: hex }}
                      ></span>
                      {`${kelvin} K`}
                    </span>
                  </TableHead>
                  <TableCell>{hex}</TableCell>
                  <TableCell>{`${rgb.r}, ${rgb.g}, ${rgb.b}`}</TableCell>
                  <TableCell className="hidden sm:table-cell">
                    {`${hsl.h}, ${hsl.s}%, ${hsl.l}%`}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
