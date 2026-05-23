"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import Dialog from "@/components/ui/Dialog";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import { createProject } from "@/services/projectService";
import { cn } from "@/lib/utils";

const COLORS = [
  { name: "blue", class: "bg-blue-500" },
  { name: "purple", class: "bg-purple-500" },
  { name: "emerald", class: "bg-emerald-500" },
  { name: "amber", class: "bg-amber-500" },
  { name: "rose", class: "bg-rose-500" },
  { name: "cyan", class: "bg-cyan-500" },
];

function ProjectForm({ onClose, onCreated }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    color: "blue",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  function update(k, v) {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    if (!form.title.trim()) {
      setErrors({ title: "Title is required" });
      return;
    }
    setLoading(true);
    try {
      const project = await createProject(form);
      toast.success("Project created");
      onCreated?.(project);
      onClose?.();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create project");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="space-y-4" onSubmit={onSubmit} noValidate>
      <Input
        label="Project title"
        placeholder="e.g. Website redesign"
        value={form.title}
        onChange={(e) => update("title", e.target.value)}
        error={errors.title}
        autoFocus
      />
      <Textarea
        label="Description (optional)"
        placeholder="What is this project about?"
        value={form.description}
        onChange={(e) => update("description", e.target.value)}
      />
      <div>
        <label className="block text-xs font-medium text-slate-300 mb-2">
          Color
        </label>
        <div className="flex items-center gap-2">
          {COLORS.map((c) => (
            <button
              key={c.name}
              type="button"
              onClick={() => update("color", c.name)}
              className={cn(
                "h-7 w-7 rounded-full ring-offset-2 ring-offset-slate-900 transition-all",
                c.class,
                form.color === c.name ? "ring-2 ring-white scale-110" : ""
              )}
              aria-label={c.name}
            />
          ))}
        </div>
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="ghost" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" loading={loading}>
          Create project
        </Button>
      </div>
    </form>
  );
}

export default function ProjectDialog({ open, onClose, onCreated }) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="New project"
      description="Group related work into a project with its own Kanban board."
    >
      {open && <ProjectForm onClose={onClose} onCreated={onCreated} />}
    </Dialog>
  );
}
