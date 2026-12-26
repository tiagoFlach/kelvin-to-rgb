"use client";

import { useEffect, useState } from "react";
import { Expand, Shrink } from "lucide-react";
import { motion } from "motion/react";
import { IconSwap } from "@/components/icon-swap";
import { Button } from "@/components/ui/button";
import { getReadableTextColor } from "@/lib/functions";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/i18n-provider";

type ColorPreviewProps = {
  rgb: { r: number; g: number; b: number };
  /** Shown over the color, except in full screen. */
  label: string;
};

/** Color swatch that can expand to full screen. */
export function ColorPreview({ rgb, label }: ColorPreviewProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const t = useI18n().messages.preview;

  // Lock the page behind the full-screen preview. iOS Safari keeps scrolling
  // the page unless the root element is locked too.
  useEffect(() => {
    if (!isExpanded) return;
    const root = document.documentElement;
    const previous = [root.style.overflow, document.body.style.overflow];
    root.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsExpanded(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      [root.style.overflow, document.body.style.overflow] = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isExpanded]);

  const color = `${rgb.r}, ${rgb.g}, ${rgb.b}`;

  return (
    <motion.div
      layout
      transition={{ type: "tween" }}
      id="color"
      className={cn(
        "group flex items-end justify-between border p-0",
        isExpanded
          ? "fixed inset-0 z-50 h-dvh w-full touch-none rounded-none"
          : "aspect-video max-h-96 w-full rounded-lg",
      )}
      style={{
        backgroundColor: `rgb(${color})`,
        // The color lights the card around it.
        boxShadow: `0 8px 48px -8px rgba(${color}, 0.45)`,
      }}
    >
      {!isExpanded && (
        <motion.span
          layout="position"
          // The same value is in the list of formats below.
          aria-hidden="true"
          className="p-4 text-4xl leading-none font-semibold tracking-tight tabular-nums sm:p-6 sm:text-6xl"
          style={{ color: getReadableTextColor(rgb) }}
        >
          {label}
        </motion.span>
      )}
      {/* In full screen, keep the button clear of the home indicator and the
          rounded corners of notched iPhones. */}
      <div
        className={cn("ml-auto p-3", isExpanded && "safe-fullscreen-button")}
      >
        <Button
          variant="secondary"
          size="icon"
          onClick={() => setIsExpanded(!isExpanded)}
          title={isExpanded ? t.exitFullScreen : t.fullScreen}
          className="rounded-full motion-safe:hover:[&_svg]:scale-110"
        >
          <IconSwap active={isExpanded} on={<Shrink />} off={<Expand />} />
        </Button>
      </div>
    </motion.div>
  );
}
