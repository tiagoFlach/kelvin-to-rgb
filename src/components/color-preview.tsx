"use client";

import { useEffect, useState } from "react";
import { Expand, Shrink } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/i18n-provider";

type ColorPreviewProps = {
  rgb: { r: number; g: number; b: number };
};

/** Color swatch that can expand to full screen. */
export function ColorPreview({ rgb }: ColorPreviewProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const t = useI18n().messages.preview;

  useEffect(() => {
    document.body.style.overflow = isExpanded ? "hidden" : "auto";
  }, [isExpanded]);

  return (
    <motion.div
      layout
      transition={{ type: "tween" }}
      id="color"
      className={cn(
        "group flex items-end justify-end border p-0 shadow-sm",
        isExpanded
          ? "fixed inset-0 z-50 h-[100dvh] w-screen rounded-none"
          : "aspect-video max-h-96 w-full rounded-lg",
      )}
      style={{ backgroundColor: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` }}
    >
      <div className={cn("p-3", isExpanded && "pr-6 pb-12")}>
        <Button
          variant="secondary"
          size="icon"
          onClick={() => setIsExpanded(!isExpanded)}
          title={isExpanded ? t.exitFullScreen : t.fullScreen}
          className="rounded-full"
        >
          {isExpanded ? <Shrink /> : <Expand />}
        </Button>
      </div>
    </motion.div>
  );
}
