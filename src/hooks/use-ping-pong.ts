import { useEffect, useRef } from "react";
import { clamp } from "@/lib/functions";

/**
 * Moves a value back and forth between `min` and `max`, one `step` every
 * `intervalMs`, while `active` is true.
 */
export function usePingPong(
  active: boolean,
  setValue: React.Dispatch<React.SetStateAction<number>>,
  min: number,
  max: number,
  step: number,
  intervalMs: number = 50,
): void {
  const direction = useRef<1 | -1>(1);

  useEffect(() => {
    if (!active) return;

    const id = setInterval(() => {
      setValue((current) => {
        const value = clamp(current, min, max);
        if (value >= max) direction.current = -1;
        if (value <= min) direction.current = 1;
        return clamp(value + direction.current * step, min, max);
      });
    }, intervalMs);

    return () => clearInterval(id);
  }, [active, setValue, min, max, step, intervalMs]);
}
