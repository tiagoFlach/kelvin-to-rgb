type ColorValuesProps = {
  values: { title: string; value: string }[];
};

/** List of the color in each format (Kelvin, RGB, HEX, HSL). */
export function ColorValues({ values }: ColorValuesProps) {
  return (
    <dl className="flex basis-2/5 flex-col divide-y border-t md:border-t-0 md:border-l md:pl-6">
      {values.map((item) => (
        <div
          key={item.title}
          className="flex flex-1 items-center justify-between gap-4 py-3"
        >
          <dt className="text-muted-foreground text-sm">{item.title}</dt>
          <dd className="font-medium tabular-nums select-all">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
