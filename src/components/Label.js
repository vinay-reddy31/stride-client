"use client";

import { X } from "lucide-react";
import { cn, labelColor } from "@/lib/utils";

export default function Label({ value, onRemove, className }) {
  const c = labelColor(value);
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-[10px] font-medium",
        c.bg,
        c.text,
        c.border,
        className
      )}
    >
      {value}
      {onRemove && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove(value);
          }}
          className="opacity-70 hover:opacity-100"
          aria-label={`Remove ${value}`}
        >
          <X className="h-2.5 w-2.5" />
        </button>
      )}
    </span>
  );
}
