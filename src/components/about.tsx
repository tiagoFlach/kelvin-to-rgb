import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { format } from "@/i18n/config";
import type { Content } from "@/i18n/content";
import { getHexFromTemperature, getRgbFromTemperature } from "@/lib/functions";

/** "#ffa757 (255, 167, 87)", the color of a temperature inside a text. */
function describeColor(kelvin: number): string {
  const { r, g, b } = getRgbFromTemperature(kelvin);
  return `${getHexFromTemperature(kelvin)} (${r}, ${g}, ${b})`;
}

/** Short explanations about color temperature. */
export function About({ content }: { content: Content["about"] }) {
  const colors = {
    c2700: describeColor(2700),
    c3000: describeColor(3000),
    c4000: describeColor(4000),
    c6500: describeColor(6500),
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2>{content.title}</h2>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {Object.entries(content.questions).map(([id, { question, answer }]) => (
          <section key={id} className="max-w-prose space-y-1.5">
            <h3 className="font-medium">{question}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {format(answer, colors)}
            </p>
          </section>
        ))}
      </CardContent>
    </Card>
  );
}
