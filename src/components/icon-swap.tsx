import { cn } from "@/lib/utils";

type IconSwapProps = {
  /** Shows `on` when true, `off` otherwise. */
  active: boolean;
  on: React.ReactNode;
  off: React.ReactNode;
};

const base = "col-start-1 row-start-1 transition-all duration-200 ease-out";
const hidden = "scale-0 opacity-0";

/** Cross-fades two stacked icons, for buttons that toggle between states. */
export function IconSwap({ active, on, off }: IconSwapProps) {
  return (
    <span
      className="grid place-items-center [&>span]:motion-reduce:transition-none"
      aria-hidden="true"
    >
      <span className={cn(base, active && `${hidden} rotate-90`)}>{off}</span>
      <span className={cn(base, !active && `${hidden} -rotate-90`)}>{on}</span>
    </span>
  );
}
