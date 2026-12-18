type ColorValuesProps = {
  values: { title: string; value: string }[];
};

/** List of the color in each format (Kelvin, RGB, HEX, HSL). */
export function ColorValues({ values }: ColorValuesProps) {
  return (
    <div className="flex basis-2/5 flex-col space-y-2 border-t pt-6 md:border-t-0 md:pt-0">
      {values.map((item) => (
        <div key={item.title} className="flex justify-between">
          <span>{item.title}</span>
          <span className="text-muted-foreground tabular-nums select-all">
            {item.value}
          </span>
        </div>
      ))}
    </div>
  );
}
