"use client";

import { X } from "lucide-react";
import { cn, labelColor } from "@/lib/utils";

export default function BoardFilters({
  priority,
  onPriorityChange,
  activeLabels,
  onToggleLabel,
  availableLabels,
  onClear,
}) {
  const hasFilter =
    priority !== "all" || (activeLabels && activeLabels.length > 0);

  return (
    <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/40 p-3">
      <select
        value={priority}
        onChange={(e) => onPriorityChange(e.target.value)}
        className="rounded-lg border border-slate-700 bg-slate-900/60 px-2 py-1.5 text-sm text-slate-100 outline-none focus:border-blue-500"
      >
        <option value="all">All priorities</option>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>

      {availableLabels && availableLabels.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          {availableLabels.map((l) => {
            const active = activeLabels.includes(l);
            const c = labelColor(l);
            return (
              <button
                key={l}
                type="button"
                onClick={() => onToggleLabel(l)}
                className={cn(
                  "inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-[10px] font-medium transition-colors",
                  active ? `${c.bg} ${c.text} ${c.border}` : "bg-slate-900 text-slate-400 border-slate-700 hover:border-slate-600"
                )}
              >
                {l}
              </button>
            );
          })}
        </div>
      )}

      {hasFilter && (
        <button
          onClick={onClear}
          className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-slate-400 hover:text-slate-100 hover:bg-slate-800"
        >
          <X className="h-3 w-3" /> Clear
        </button>
      )}
    </div>
  );
}
