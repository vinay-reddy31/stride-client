"use client";

import Link from "next/link";
import { Trash2 } from "lucide-react";
import { cn, relativeTime } from "@/lib/utils";

const COLOR_BAR = {
  blue: "from-blue-500 to-blue-700",
  purple: "from-purple-500 to-purple-700",
  emerald: "from-emerald-500 to-emerald-700",
  amber: "from-amber-500 to-amber-700",
  rose: "from-rose-500 to-rose-700",
  cyan: "from-cyan-500 to-cyan-700",
};

export default function ProjectCard({ project, onDelete }) {
  const bar = COLOR_BAR[project.color] || COLOR_BAR.blue;
  const total = project.stats?.total || 0;
  const done = project.stats?.done || 0;
  const pct = total ? Math.round((done / total) * 100) : 0;

  return (
    <div className="group relative overflow-hidden rounded-xl border border-slate-800 bg-slate-900/60 transition-colors hover:border-slate-700">
      <div className={cn("h-1 w-full bg-gradient-to-r", bar)} />
      <Link href={`/projects/${project._id}`} className="block p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              {project.key && (
                <span className="font-mono text-[10px] uppercase tracking-wider rounded-md bg-slate-800 px-1.5 py-0.5 text-slate-300">
                  {project.key}
                </span>
              )}
              <h3 className="truncate text-base font-semibold text-slate-100">
                {project.title}
              </h3>
            </div>
            {project.description && (
              <p className="mt-1 line-clamp-2 text-sm text-slate-400">
                {project.description}
              </p>
            )}
          </div>
        </div>

        <div className="mt-5 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>{done}/{total} done</span>
            <span>{pct}%</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className={cn("h-full bg-gradient-to-r", bar)}
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs text-slate-500">
            <div className="flex items-center gap-3">
              <span>
                <span className="text-slate-300">{project.stats?.todo || 0}</span>{" "}
                todo
              </span>
              <span>
                <span className="text-amber-300">
                  {project.stats?.in_progress || 0}
                </span>{" "}
                active
              </span>
            </div>
            <span>{relativeTime(project.updatedAt)}</span>
          </div>
        </div>
      </Link>
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onDelete?.(project);
        }}
        className="absolute right-3 top-3 hidden rounded-md p-1.5 text-slate-500 hover:bg-slate-800 hover:text-red-400 group-hover:inline-flex transition-colors"
        aria-label="Delete project"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
}
