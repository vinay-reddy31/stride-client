"use client";

import { cn } from "@/lib/utils";

const VARIANTS = {
  primary:
    "bg-blue-500 hover:bg-blue-400 text-white border-transparent shadow-sm shadow-blue-500/20",
  secondary:
    "bg-slate-800 hover:bg-slate-700 text-slate-100 border-slate-700",
  ghost:
    "bg-transparent hover:bg-slate-800 text-slate-200 border-transparent",
  outline:
    "bg-transparent hover:bg-slate-800 text-slate-200 border-slate-700",
  danger:
    "bg-red-500/90 hover:bg-red-500 text-white border-transparent",
};

const SIZES = {
  sm: "h-8 px-3 text-xs",
  md: "h-9 px-4 text-sm",
  lg: "h-11 px-5 text-base",
  icon: "h-9 w-9",
};

export default function Button({
  variant = "primary",
  size = "md",
  className,
  disabled,
  loading,
  children,
  ...props
}) {
  return (
    <button
      disabled={disabled || loading}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        "focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:ring-offset-1 focus:ring-offset-slate-950",
        VARIANTS[variant],
        SIZES[size],
        className
      )}
      {...props}
    >
      {loading && (
        <span className="h-3 w-3 animate-spin rounded-full border-2 border-current border-r-transparent" />
      )}
      {children}
    </button>
  );
}
