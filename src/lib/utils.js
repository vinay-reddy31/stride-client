import clsx from "clsx";

export function cn(...args) {
  return clsx(args);
}

export function formatDate(d) {
  if (!d) return "";
  const date = typeof d === "string" ? new Date(d) : d;
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year:
      date.getFullYear() === new Date().getFullYear() ? undefined : "numeric",
  });
}

export function relativeTime(d) {
  if (!d) return "";
  const date = typeof d === "string" ? new Date(d) : d;
  const diff = (Date.now() - date.getTime()) / 1000;
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
  return formatDate(date);
}

export const STATUS_LABEL = {
  todo: "To Do",
  in_progress: "In Progress",
  done: "Done",
};

export const STATUS_ORDER = ["todo", "in_progress", "done"];

export const PRIORITY_LABEL = {
  low: "Low",
  medium: "Medium",
  high: "High",
};

const LABEL_PALETTE = [
  { bg: "bg-blue-500/15", text: "text-blue-300", border: "border-blue-500/30" },
  { bg: "bg-emerald-500/15", text: "text-emerald-300", border: "border-emerald-500/30" },
  { bg: "bg-purple-500/15", text: "text-purple-300", border: "border-purple-500/30" },
  { bg: "bg-amber-500/15", text: "text-amber-300", border: "border-amber-500/30" },
  { bg: "bg-rose-500/15", text: "text-rose-300", border: "border-rose-500/30" },
  { bg: "bg-cyan-500/15", text: "text-cyan-300", border: "border-cyan-500/30" },
  { bg: "bg-indigo-500/15", text: "text-indigo-300", border: "border-indigo-500/30" },
];

export function labelColor(label) {
  if (!label) return LABEL_PALETTE[0];
  let hash = 0;
  for (let i = 0; i < label.length; i++) {
    hash = (hash * 31 + label.charCodeAt(i)) | 0;
  }
  return LABEL_PALETTE[Math.abs(hash) % LABEL_PALETTE.length];
}
