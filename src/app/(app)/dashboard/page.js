"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Circle,
  CircleDot,
  CheckCircle2,
  FolderKanban,
  ArrowUpRight,
  Plus,
} from "lucide-react";
import toast from "react-hot-toast";
import { getStats, listTasks } from "@/services/taskService";
import { listProjects } from "@/services/projectService";
import { useAuth } from "@/context/AuthContext";
import { Card } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { STATUS_LABEL, relativeTime } from "@/lib/utils";

const PRIORITY_TONE = { high: "red", medium: "yellow", low: "blue" };

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const [s, r, p] = await Promise.all([
          getStats(),
          listTasks({ limit: 5 }),
          listProjects(),
        ]);
        if (cancelled) return;
        setStats(s);
        setRecent(r);
        setProjects(p);
      } catch (err) {
        toast.error(err.response?.data?.message || "Failed to load dashboard");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const cards = [
    {
      label: "Projects",
      value: stats?.projects ?? 0,
      icon: FolderKanban,
      tone: "text-purple-300 bg-purple-500/10 border-purple-500/30",
    },
    {
      label: "To Do",
      value: stats?.todo ?? 0,
      icon: Circle,
      tone: "text-slate-300 bg-slate-700/30 border-slate-600",
    },
    {
      label: "In Progress",
      value: stats?.in_progress ?? 0,
      icon: CircleDot,
      tone: "text-amber-300 bg-amber-500/10 border-amber-500/30",
    },
    {
      label: "Done",
      value: stats?.done ?? 0,
      icon: CheckCircle2,
      tone: "text-emerald-300 bg-emerald-500/10 border-emerald-500/30",
    },
  ];

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm text-slate-400">
            Welcome back{user?.name ? `, ${user.name.split(" ")[0]}` : ""} 👋
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight">
            Here&apos;s what&apos;s on your plate
          </h2>
        </div>
        <Link href="/projects">
          <Button size="sm">
            <Plus className="h-4 w-4" /> New project
          </Button>
        </Link>
      </header>

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <Card key={c.label} className="p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-500">
                  {c.label}
                </p>
                <p className="mt-2 text-3xl font-semibold text-slate-100">
                  {loading ? "—" : c.value}
                </p>
              </div>
              <div
                className={`grid h-9 w-9 place-items-center rounded-lg border ${c.tone}`}
              >
                <c.icon className="h-4 w-4" />
              </div>
            </div>
          </Card>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 p-5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold">Recent tasks</h3>
            <Link
              href="/projects"
              className="text-xs text-blue-400 hover:text-blue-300 inline-flex items-center gap-1"
            >
              View all <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="mt-4 divide-y divide-slate-800">
            {loading ? (
              <p className="py-6 text-sm text-slate-500">Loading…</p>
            ) : recent.length === 0 ? (
              <p className="py-6 text-sm text-slate-500">
                No tasks yet. Create a project and start adding tasks.
              </p>
            ) : (
              recent.map((t) => (
                <Link
                  key={t._id}
                  href={`/projects/${t.projectId?._id || t.projectId}`}
                  className="flex items-center justify-between gap-3 py-3 hover:bg-slate-900/40 -mx-2 px-2 rounded-md transition-colors"
                >
                  <div className="min-w-0">
                    <p className="flex items-center gap-2 truncate text-sm font-medium text-slate-100">
                      {t.key && (
                        <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500 shrink-0">
                          {t.key}
                        </span>
                      )}
                      <span className="truncate">{t.title}</span>
                    </p>
                    <p className="mt-0.5 truncate text-xs text-slate-500">
                      {t.projectId?.title || "Project"} · updated{" "}
                      {relativeTime(t.updatedAt)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Badge tone={PRIORITY_TONE[t.priority] || "default"}>
                      {t.priority}
                    </Badge>
                    <Badge
                      tone={
                        t.status === "done"
                          ? "green"
                          : t.status === "in_progress"
                          ? "yellow"
                          : "default"
                      }
                    >
                      {STATUS_LABEL[t.status]}
                    </Badge>
                  </div>
                </Link>
              ))
            )}
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold">Your projects</h3>
            <Link
              href="/projects"
              className="text-xs text-blue-400 hover:text-blue-300"
            >
              Manage
            </Link>
          </div>
          <div className="mt-4 space-y-2">
            {loading ? (
              <p className="text-sm text-slate-500">Loading…</p>
            ) : projects.length === 0 ? (
              <p className="text-sm text-slate-500">
                No projects yet.{" "}
                <Link href="/projects" className="text-blue-400">
                  Create one
                </Link>
              </p>
            ) : (
              projects.slice(0, 5).map((p) => (
                <Link
                  key={p._id}
                  href={`/projects/${p._id}`}
                  className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/40 px-3 py-2 hover:border-slate-700 transition-colors"
                >
                  <span className="truncate text-sm text-slate-200">
                    {p.title}
                  </span>
                  <span className="text-xs text-slate-500">
                    {p.stats?.total || 0} tasks
                  </span>
                </Link>
              ))
            )}
          </div>
        </Card>
      </section>
    </div>
  );
}
