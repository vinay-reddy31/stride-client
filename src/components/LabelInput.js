"use client";

import { useState } from "react";
import Label from "@/components/Label";

export default function LabelInput({ value = [], onChange, label = "Labels" }) {
  const [draft, setDraft] = useState("");

  function add() {
    const v = draft.trim();
    if (!v) return;
    if (v.length > 24) return;
    if (value.includes(v)) {
      setDraft("");
      return;
    }
    onChange?.([...value, v]);
    setDraft("");
  }

  function remove(v) {
    onChange?.(value.filter((x) => x !== v));
  }

  function onKeyDown(e) {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      add();
    } else if (e.key === "Backspace" && !draft && value.length) {
      remove(value[value.length - 1]);
    }
  }

  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-xs font-medium text-slate-300">{label}</label>
      )}
      <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/60 px-2 py-2 min-h-10 focus-within:border-blue-500">
        {value.map((v) => (
          <Label key={v} value={v} onRemove={remove} />
        ))}
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={onKeyDown}
          onBlur={add}
          placeholder={value.length === 0 ? "frontend, bug, urgent…" : ""}
          className="flex-1 min-w-32 bg-transparent text-sm text-slate-100 placeholder:text-slate-500 outline-none"
        />
      </div>
      <p className="text-[11px] text-slate-500">
        Press Enter or comma to add. Backspace to remove the last.
      </p>
    </div>
  );
}
