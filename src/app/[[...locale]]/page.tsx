import { About } from "@/components/about";
import { Converter } from "@/components/converter";
import { TemperatureTable } from "@/components/temperature-table";
import { getContent } from "@/i18n/content";
import { type LocaleParams, localeFromParams } from "@/i18n/params";

export default async function Home({ params }: LocaleParams) {
  const content = getContent(localeFromParams(await params));

  return (
    <div className="space-y-4">
      <Converter />
      <TemperatureTable content={content.table} />
      <About content={content.about} />
    </div>
  );
}
