"use client";

import { use, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ChevronLeft, Plus, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import Button from "@/components/ui/Button";
import KanbanBoard from "@/components/KanbanBoard";
import TaskDialog from "@/components/TaskDialog";
import ConfirmDialog from "@/components/ConfirmDialog";
import BoardFilters from "@/components/BoardFilters";
import { getProject } from "@/services/projectService";
import { listTasks, deleteTask } from "@/services/taskService";

export default function ProjectBoardPage({ params }) {
  const { id } = use(params);
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [taskDialog, setTaskDialog] = useState({ open: false, task: null, status: "todo" });
  const [confirmDel, setConfirmDel] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const [priority, setPriority] = useState("all");
  const [activeLabels, setActiveLabels] = useState([]);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const [p, ts] = await Promise.all([getProject(id), listTasks({ projectId: id })]);
        if (cancelled) return;
        setProject(p);
        setTasks(ts);
      } catch (err) {
        if (!cancelled)
          toast.error(err.response?.data?.message || "Failed to load project");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [id]);

  const availableLabels = useMemo(() => {
    const set = new Set();
    tasks.forEach((t) => (t.labels || []).forEach((l) => set.add(l)));
    return Array.from(set).sort();
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => {
      if (priority !== "all" && t.priority !== priority) return false;
      if (activeLabels.length > 0) {
        const taskLabels = t.labels || [];
        if (!activeLabels.every((l) => taskLabels.includes(l))) return false;
      }
      return true;
    });
  }, [tasks, priority, activeLabels]);

  function onCreate(status) {
    setTaskDialog({ open: true, task: null, status });
  }

  function onOpenTask(task) {
    setTaskDialog({ open: true, task, status: task.status });
  }

  function onSaved(saved) {
    setTasks((prev) => {
      const idx = prev.findIndex((t) => t._id === saved._id);
      if (idx >= 0) {
        const next = prev.slice();
        next[idx] = saved;
        return next;
      }
      return [...prev, saved];
    });
  }

  async function onDeleteTask() {
    if (!confirmDel) return;
    setDeleting(true);
    try {
      await deleteTask(confirmDel._id);
      setTasks((prev) => prev.filter((t) => t._id !== confirmDel._id));
      toast.success("Task deleted");
      setConfirmDel(null);
      setTaskDialog({ open: false, task: null, status: "todo" });
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete task");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-slate-200"
        >
          <ChevronLeft className="h-3.5 w-3.5" /> All projects
        </Link>
        <header className="mt-3 flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              {project?.key && (
                <span className="font-mono text-[11px] uppercase tracking-wider rounded-md bg-slate-800 px-1.5 py-0.5 text-slate-300">
                  {project.key}
                </span>
              )}
              <h2 className="text-2xl font-semibold tracking-tight">
                {loading ? "Loading…" : project?.title}
              </h2>
            </div>
            {project?.description && (
              <p className="mt-1 text-sm text-slate-400 max-w-2xl">
                {project.description}
              </p>
            )}
          </div>
          <Button onClick={() => onCreate("todo")}>
            <Plus className="h-4 w-4" /> Add task
          </Button>
        </header>
      </div>

      {!loading && (
        <BoardFilters
          priority={priority}
          onPriorityChange={setPriority}
          activeLabels={activeLabels}
          onToggleLabel={(l) =>
            setActiveLabels((prev) =>
              prev.includes(l) ? prev.filter((x) => x !== l) : [...prev, l]
            )
          }
          availableLabels={availableLabels}
          onClear={() => {
            setPriority("all");
            setActiveLabels([]);
          }}
        />
      )}

      {loading ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-96 rounded-2xl border border-slate-800 bg-slate-900/30 animate-pulse"
            />
          ))}
        </div>
      ) : (
        <KanbanBoard
          tasks={filteredTasks}
          allTasks={tasks}
          setTasks={setTasks}
          onCreate={onCreate}
          onOpenTask={onOpenTask}
        />
      )}

      <TaskDialog
        open={taskDialog.open}
        onClose={() => setTaskDialog({ open: false, task: null, status: "todo" })}
        onSaved={onSaved}
        projectId={id}
        task={taskDialog.task}
        defaultStatus={taskDialog.status}
      />

      {taskDialog.open && taskDialog.task && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
          <button
            onClick={() => setConfirmDel(taskDialog.task)}
            className="inline-flex items-center gap-2 rounded-lg border border-red-500/30 bg-slate-900 px-4 py-2 text-sm text-red-400 shadow-xl hover:bg-red-500/10 transition-colors"
          >
            <Trash2 className="h-4 w-4" /> Delete task
          </button>
        </div>
      )}

      <ConfirmDialog
        open={!!confirmDel}
        onClose={() => setConfirmDel(null)}
        onConfirm={onDeleteTask}
        title="Delete task?"
        description={`"${confirmDel?.title}" will be permanently removed.`}
        confirmLabel="Delete task"
        loading={deleting}
      />
    </div>
  );
}
