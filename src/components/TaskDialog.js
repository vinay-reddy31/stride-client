"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import Dialog from "@/components/ui/Dialog";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Select from "@/components/ui/Select";
import LabelInput from "@/components/LabelInput";
import TaskComments from "@/components/TaskComments";
import { createTask, updateTask } from "@/services/taskService";

function dateInputValue(d) {
  if (!d) return "";
  const date = new Date(d);
  if (Number.isNaN(date.getTime())) return "";
  return date.toISOString().slice(0, 10);
}

function TaskForm({ projectId, task, defaultStatus, onClose, onSaved }) {
  const isEdit = !!task;
  const [form, setForm] = useState(() => ({
    title: task?.title || "",
    description: task?.description || "",
    status: task?.status || defaultStatus || "todo",
    priority: task?.priority || "medium",
    dueDate: dateInputValue(task?.dueDate),
    labels: task?.labels || [],
    points: task?.points ?? "",
  }));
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
      const payload = {
        ...form,
        dueDate: form.dueDate || null,
        points: form.points === "" ? null : Number(form.points),
      };
      const saved = isEdit
        ? await updateTask(task._id, payload)
        : await createTask({ ...payload, projectId });
      toast.success(isEdit ? "Task updated" : "Task created");
      onSaved?.(saved);
      onClose?.();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save task");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="space-y-4" onSubmit={onSubmit} noValidate>
      {isEdit && task.key && (
        <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
          {task.key}
        </div>
      )}
      <Input
        label="Title"
        placeholder="What needs to be done?"
        value={form.title}
        onChange={(e) => update("title", e.target.value)}
        error={errors.title}
        autoFocus
      />
      <Textarea
        label="Description"
        rows={4}
        placeholder="Add details, links, acceptance criteria…"
        value={form.description}
        onChange={(e) => update("description", e.target.value)}
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Select
          label="Status"
          value={form.status}
          onChange={(e) => update("status", e.target.value)}
        >
          <option value="todo">To Do</option>
          <option value="in_progress">In Progress</option>
          <option value="done">Done</option>
        </Select>
        <Select
          label="Priority"
          value={form.priority}
          onChange={(e) => update("priority", e.target.value)}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </Select>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="Due date"
          type="date"
          value={form.dueDate}
          onChange={(e) => update("dueDate", e.target.value)}
        />
        <Input
          label="Story points"
          type="number"
          min="0"
          max="999"
          placeholder="—"
          value={form.points}
          onChange={(e) => update("points", e.target.value)}
        />
      </div>
      <LabelInput
        value={form.labels}
        onChange={(labels) => update("labels", labels)}
      />
      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="ghost" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" loading={loading}>
          {isEdit ? "Save changes" : "Create task"}
        </Button>
      </div>

      {isEdit && <TaskComments taskId={task._id} />}
    </form>
  );
}

export default function TaskDialog({
  open,
  onClose,
  onSaved,
  projectId,
  task,
  defaultStatus = "todo",
}) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={task ? "Edit task" : "New task"}
      size="xl"
    >
      {open && (
        <TaskForm
          key={task?._id || `new-${defaultStatus}`}
          projectId={projectId}
          task={task}
          defaultStatus={defaultStatus}
          onClose={onClose}
          onSaved={onSaved}
        />
      )}
    </Dialog>
  );
}
