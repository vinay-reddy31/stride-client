"use client";

import { useMemo, useState } from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  closestCorners,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates, arrayMove } from "@dnd-kit/sortable";
import KanbanColumn from "@/components/KanbanColumn";
import TaskCard from "@/components/TaskCard";
import { STATUS_ORDER } from "@/lib/utils";
import { reorderTasks } from "@/services/taskService";

function groupTasks(tasks) {
  const groups = { todo: [], in_progress: [], done: [] };
  for (const t of tasks) {
    (groups[t.status] || groups.todo).push(t);
  }
  for (const k of Object.keys(groups)) {
    groups[k].sort(
      (a, b) =>
        (a.order ?? 0) - (b.order ?? 0) ||
        (a.createdAt || "").localeCompare(b.createdAt || "")
    );
  }
  return groups;
}

export default function KanbanBoard({
  tasks,
  allTasks,
  setTasks,
  onCreate,
  onOpenTask,
}) {
  // `tasks` is the filtered view (what we render); `allTasks` is the source-of-truth
  // we mutate via setTasks. If allTasks isn't provided, fall back to tasks.
  const source = allTasks || tasks;
  const [activeId, setActiveId] = useState(null);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const groups = useMemo(() => groupTasks(tasks), [tasks]);
  const activeTask = useMemo(
    () => (activeId ? source.find((t) => t._id === activeId) : null),
    [activeId, source]
  );

  function findContainer(id) {
    if (STATUS_ORDER.includes(id)) return id;
    const t = source.find((x) => x._id === id);
    return t?.status || null;
  }

  function persistOrder(next) {
    const items = [];
    for (const status of STATUS_ORDER) {
      next
        .filter((t) => t.status === status)
        .forEach((t, i) => {
          items.push({ id: t._id, status, order: i });
        });
    }
    reorderTasks(items).catch(() => {});
  }

  function onDragStart(e) {
    setActiveId(e.active.id);
  }

  function onDragOver(e) {
    const { active, over } = e;
    if (!over) return;
    const activeContainer = findContainer(active.id);
    const overContainer = findContainer(over.id);
    if (!activeContainer || !overContainer) return;
    if (activeContainer === overContainer) return;

    setTasks((prev) => {
      return prev.map((t) =>
        t._id === active.id ? { ...t, status: overContainer } : t
      );
    });
  }

  function onDragEnd(e) {
    const { active, over } = e;
    setActiveId(null);
    if (!over) return;

    const overContainer = findContainer(over.id);
    if (!overContainer) return;

    setTasks((prev) => {
      const activeIndex = prev.findIndex((t) => t._id === active.id);
      if (activeIndex < 0) return prev;
      let next = prev.slice();
      next[activeIndex] = { ...next[activeIndex], status: overContainer };

      const sameColTasks = next.filter((t) => t.status === overContainer);
      const fromIdx = sameColTasks.findIndex((t) => t._id === active.id);
      let toIdx;
      if (over.id === overContainer) {
        toIdx = sameColTasks.length - 1;
      } else {
        toIdx = sameColTasks.findIndex((t) => t._id === over.id);
        if (toIdx < 0) toIdx = sameColTasks.length - 1;
      }
      const reordered = arrayMove(sameColTasks, fromIdx, toIdx);
      const others = next.filter((t) => t.status !== overContainer);
      const final = [
        ...others,
        ...reordered.map((t, i) => ({ ...t, order: i })),
      ];
      persistOrder(final);
      return final;
    });
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDragEnd={onDragEnd}
      onDragCancel={() => setActiveId(null)}
    >
      <div className="flex gap-4 overflow-x-auto pb-4 md:overflow-visible md:flex-row flex-col">
        {STATUS_ORDER.map((status) => (
          <KanbanColumn
            key={status}
            status={status}
            tasks={groups[status]}
            onCreate={onCreate}
            onOpenTask={onOpenTask}
          />
        ))}
      </div>
      <DragOverlay>
        {activeTask ? <TaskCard task={activeTask} dragging /> : null}
      </DragOverlay>
    </DndContext>
  );
}
