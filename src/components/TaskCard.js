"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Calendar, Flag, MessageSquare, MoreHorizontal } from "lucide-react";
import Badge from "@/components/ui/Badge";
import Label from "@/components/Label";
import { formatDate, cn } from "@/lib/utils";

const PRIORITY_TONE = { high: "red", medium: "yellow", low: "blue" };

function isOverdue(d, status) {
  if (!d || status === "done") return false;
  return new Date(d).getTime() < Date.now() - 86400_000;
}

export default function TaskCard({ task, onClick, dragging }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task._id, data: { type: "task", task } });

  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
  };

  const overdue = isOverdue(task.dueDate, task.status);

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={(e) => {
        if (isDragging) return;
        onClick?.(task);
      }}
      className={cn(
        "group cursor-grab active:cursor-grabbing rounded-lg border border-slate-800 bg-slate-900 p-3 shadow-sm hover:border-slate-700 transition-colors",
        (isDragging || dragging) && "opacity-50 border-blue-500/40"
      )}
    >
      <div className="flex items-center justify-between gap-2 mb-1.5">
        {task.key ? (
          <span className="font-mono text-[10px] uppercase tracking-wide text-slate-500">
            {task.key}
          </span>
        ) : <span />}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onClick?.(task);
          }}
          className="text-slate-500 hover:text-slate-200 opacity-0 group-hover:opacity-100 transition-opacity"
          aria-label="Open task"
        >
          <MoreHorizontal className="h-4 w-4" />
        </button>
      </div>
      <p className="text-sm font-medium text-slate-100 line-clamp-2">
        {task.title}
      </p>
      {task.description && (
        <p className="mt-1 line-clamp-2 text-xs text-slate-400">
          {task.description}
        </p>
      )}
      {task.labels && task.labels.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1">
          {task.labels.map((l) => (
            <Label key={l} value={l} />
          ))}
        </div>
      )}
      <div className="mt-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Badge tone={PRIORITY_TONE[task.priority] || "default"}>
            <Flag className="h-2.5 w-2.5" />
            {task.priority}
          </Badge>
          {typeof task.points === "number" && (
            <span className="inline-flex items-center justify-center min-w-5 h-5 rounded-full bg-slate-800 border border-slate-700 px-1.5 text-[10px] font-semibold text-slate-200">
              {task.points}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {task.commentCount > 0 && (
            <span className="inline-flex items-center gap-0.5 text-[11px] text-slate-400">
              <MessageSquare className="h-3 w-3" />
              {task.commentCount}
            </span>
          )}
          {task.dueDate && (
            <span
              className={cn(
                "inline-flex items-center gap-1 text-[11px]",
                overdue ? "text-red-400" : "text-slate-400"
              )}
            >
              <Calendar className="h-3 w-3" />
              {formatDate(task.dueDate)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
