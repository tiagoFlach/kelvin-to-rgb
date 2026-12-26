"use client";

import { Minus, Pause, Plus, RefreshCcw, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { IconSwap } from "@/components/icon-swap";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { usePingPong } from "@/hooks/use-ping-pong";
import { clamp } from "@/lib/functions";
import { useI18n } from "@/i18n/i18n-provider";

type SliderControlProps = {
  id: string;
  label: string;
  /** Used in the accessible names, e.g. "Kelvin" or "brightness". */
  name: string;
  /** Raw value: may be out of range while the user types in the number input. */
  value: number;
  setValue: React.Dispatch<React.SetStateAction<number>>;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  ticks: number[];
  /** Colors along the track, from `min` to `max`. */
  trackColors: string[];
  /** Color at the current position, shown in the thumb. */
  color: string;
  isAnimating: boolean;
  setIsAnimating: (animating: boolean) => void;
};

/**
 * Range slider with tick labels, -/+ buttons, a number input, reset and a
 * back-and-forth animation.
 */
export function SliderControl({
  id,
  label,
  name,
  value,
  setValue,
  min,
  max,
  step,
  defaultValue,
  ticks,
  trackColors,
  color,
  isAnimating,
  setIsAnimating,
}: SliderControlProps) {
  const safeValue = clamp(value, min, max);
  const { messages, format } = useI18n();
  const t = messages.controls;

  usePingPong(isAnimating, setValue, min, max, step);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue(Number(event.target.value));
  };

  return (
    <div className="flex flex-col space-y-4">
      <Label htmlFor={id}>{label}</Label>
      <div className="flex flex-col space-y-1">
        {/* Native range input: the shadcn Input styles (border, height) do not fit it. */}
        <input
          type="range"
          id={id}
          min={min}
          max={max}
          step={step}
          value={safeValue}
          onChange={handleChange}
          className="range-slider"
          style={
            {
              "--range-stops": trackColors.join(", "),
              "--range-start": trackColors[0],
              "--range-end": trackColors[trackColors.length - 1],
              "--range-color": color,
            } as React.CSSProperties
          }
        />
        <div
          className="text-muted-foreground relative mx-3.5 h-5 text-xs tabular-nums sm:text-sm"
          aria-hidden="true"
        >
          {/* mx-3.5 is half the 28 px thumb: tick centers line up with it. */}
          {ticks.map((tick) => (
            <span
              key={tick}
              className="absolute -translate-x-1/2"
              style={{ left: `${((tick - min) / (max - min)) * 100}%` }}
            >
              {tick}
            </span>
          ))}
        </div>
      </div>
      <div className="flex flex-row gap-2">
        <ButtonGroup className="w-full">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setValue(clamp(safeValue - step, min, max))}
            title={format(t.decrease, { name })}
          >
            <Minus />
          </Button>
          <Input
            type="number"
            // Numeric keypad on iOS instead of the full keyboard.
            inputMode="numeric"
            enterKeyHint="done"
            placeholder={name}
            aria-label={name}
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={handleChange}
            onBlur={() => setValue(safeValue)}
            className="w-full [appearance:textfield] text-center tabular-nums [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          />
          <Button
            variant="outline"
            size="icon"
            onClick={() => setValue(clamp(safeValue + step, min, max))}
            title={format(t.increase, { name })}
          >
            <Plus />
          </Button>
        </ButtonGroup>
        <Button
          variant="outline"
          size="icon"
          onClick={() => {
            setIsAnimating(false);
            setValue(defaultValue);
          }}
          title={format(t.reset, { name })}
          className="motion-safe:hover:[&_svg]:-rotate-45 motion-safe:active:[&_svg]:-rotate-180"
        >
          <RotateCcw />
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={() => setIsAnimating(!isAnimating)}
          title={isAnimating ? t.stopAnimation : t.animate}
          aria-pressed={isAnimating}
        >
          <IconSwap active={isAnimating} on={<Pause />} off={<RefreshCcw />} />
        </Button>
      </div>
    </div>
  );
}
