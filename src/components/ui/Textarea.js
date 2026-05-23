"use client";

import { cn } from "@/lib/utils";
import { forwardRef } from "react";

const Textarea = forwardRef(function Textarea(
  { className, label, error, rows = 3, ...props },
  ref
) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-xs font-medium text-slate-300">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        rows={rows}
        className={cn(
          "w-full rounded-lg border bg-slate-900/60 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 resize-none",
          "border-slate-700 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20",
          "transition-colors",
          error && "border-red-500",
          className
        )}
        {...props}
      />
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
});

export default Textarea;
