"use client";

import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { Plus } from "lucide-react";
import TaskCard from "@/components/TaskCard";
import { STATUS_LABEL, cn } from "@/lib/utils";

const COL_TONE = {
  todo: "border-slate-700 text-slate-300",
  in_progress: "border-amber-500/40 text-amber-300",
  done: "border-emerald-500/40 text-emerald-300",
};

export default function KanbanColumn({
  status,
  tasks,
  onCreate,
  onOpenTask,
}) {
  const { setNodeRef, isOver } = useDroppable({
    id: status,
    data: { type: "column", status },
  });

  const ids = tasks.map((t) => t._id);

  return (
    <div
      ref={setNodeRef}
      className={cn(
        "flex w-full md:w-80 shrink-0 flex-col rounded-2xl border border-slate-800 bg-slate-900/40 transition-colors",
        isOver && "border-blue-500/50 bg-slate-900/70"
      )}
    >
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800">
        <div className={cn("inline-flex items-center gap-2", COL_TONE[status])}>
          <span className="text-xs font-semibold uppercase tracking-wider">
            {STATUS_LABEL[status]}
          </span>
          <span className="rounded-md bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-300">
            {tasks.length}
          </span>
        </div>
        <button
          onClick={() => onCreate?.(status)}
          className="text-slate-500 hover:text-slate-200 transition-colors"
          aria-label="Add task"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
      <SortableContext items={ids} strategy={verticalListSortingStrategy}>
        <div className="flex-1 space-y-2 p-3 min-h-32">
          {tasks.length === 0 ? (
            <button
              onClick={() => onCreate?.(status)}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-dashed border-slate-800 px-3 py-6 text-xs text-slate-500 hover:border-slate-700 hover:text-slate-300 transition-colors"
            >
              <Plus className="h-3.5 w-3.5" /> Add task
            </button>
          ) : (
            tasks.map((task) => (
              <TaskCard key={task._id} task={task} onClick={onOpenTask} />
            ))
          )}
        </div>
      </SortableContext>
    </div>
  );
}
