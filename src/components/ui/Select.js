"use client";

import { cn } from "@/lib/utils";

export default function Select({ className, label, children, ...props }) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-xs font-medium text-slate-300">
          {label}
        </label>
      )}
      <select
        className={cn(
          "w-full h-10 rounded-lg border bg-slate-900/60 px-3 text-sm text-slate-100",
          "border-slate-700 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20",
          "transition-colors",
          className
        )}
        {...props}
      >
        {children}
      </select>
    </div>
  );
}
