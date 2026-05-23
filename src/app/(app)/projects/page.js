"use client";

import { useEffect, useState } from "react";
import { Plus, FolderKanban } from "lucide-react";
import toast from "react-hot-toast";
import Button from "@/components/ui/Button";
import ProjectCard from "@/components/ProjectCard";
import ProjectDialog from "@/components/ProjectDialog";
import ConfirmDialog from "@/components/ConfirmDialog";
import { listProjects, deleteProject } from "@/services/projectService";

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [confirmDel, setConfirmDel] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const data = await listProjects();
        if (!cancelled) setProjects(data);
      } catch (err) {
        if (!cancelled) toast.error(err.response?.data?.message || "Failed to load projects");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  async function onConfirmDelete() {
    if (!confirmDel) return;
    setDeleting(true);
    try {
      await deleteProject(confirmDel._id);
      toast.success("Project deleted");
      setProjects((p) => p.filter((x) => x._id !== confirmDel._id));
      setConfirmDel(null);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Projects</h2>
          <p className="mt-1 text-sm text-slate-400">
            Group work into focused projects.
          </p>
        </div>
        <Button onClick={() => setShowCreate(true)}>
          <Plus className="h-4 w-4" />
          New project
        </Button>
      </header>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-44 rounded-xl border border-slate-800 bg-slate-900/40 animate-pulse"
            />
          ))}
        </div>
      ) : projects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-800 bg-slate-900/30 p-12 text-center">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-slate-800/70 text-slate-300">
            <FolderKanban className="h-5 w-5" />
          </div>
          <h3 className="mt-4 text-base font-semibold">No projects yet</h3>
          <p className="mt-1 text-sm text-slate-400">
            Create your first project to start tracking work.
          </p>
          <Button className="mt-5" onClick={() => setShowCreate(true)}>
            <Plus className="h-4 w-4" />
            Create project
          </Button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard
              key={p._id}
              project={p}
              onDelete={(proj) => setConfirmDel(proj)}
            />
          ))}
        </div>
      )}

      <ProjectDialog
        open={showCreate}
        onClose={() => setShowCreate(false)}
        onCreated={(p) => setProjects((prev) => [{ ...p, stats: { todo: 0, in_progress: 0, done: 0, total: 0 } }, ...prev])}
      />
      <ConfirmDialog
        open={!!confirmDel}
        onClose={() => setConfirmDel(null)}
        onConfirm={onConfirmDelete}
        title="Delete project?"
        description={`This will permanently delete "${confirmDel?.title}" and all its tasks. This action cannot be undone.`}
        confirmLabel="Delete project"
        loading={deleting}
      />
    </div>
  );
}
