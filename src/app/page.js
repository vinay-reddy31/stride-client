"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Kanban, Layers, Sparkles, Zap } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import Button from "@/components/ui/Button";

export default function LandingPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) router.replace("/dashboard");
  }, [user, loading, router]);

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[600px] w-[900px] rounded-full bg-blue-500/20 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[600px] rounded-full bg-purple-500/15 blur-[100px]" />
      </div>

      <nav className="flex items-center justify-between px-6 py-5 md:px-12">
        <Link href="/" className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-500">
            <Kanban className="h-4 w-4 text-white" />
          </div>
          <span className="text-lg font-semibold tracking-tight">Stride</span>
        </Link>
        <div className="flex items-center gap-2">
          <Link href="/login">
            <Button variant="ghost" size="sm">
              Sign in
            </Button>
          </Link>
          <Link href="/register">
            <Button size="sm">
              Get started <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </nav>

      <main className="px-6 md:px-12">
        <section className="mx-auto max-w-4xl pt-16 pb-10 text-center md:pt-28">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/60 px-3 py-1 text-xs text-slate-300">
            <Sparkles className="h-3 w-3 text-blue-400" /> Built for modern teams
          </div>
          <h1 className="mt-6 text-4xl font-bold tracking-tight md:text-6xl">
            Ship work faster with a board that{" "}
            <span className="gradient-text">actually feels good</span>.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-slate-400 md:text-lg">
            Stride is a focused project management workspace — projects, tasks,
            and a snappy Kanban board with drag-and-drop. No clutter. No noise.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <Link href="/register">
              <Button size="lg">
                Create your workspace <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" size="lg">
                I already have an account
              </Button>
            </Link>
          </div>
        </section>

        <section className="mx-auto grid max-w-5xl gap-4 pb-24 md:grid-cols-3">
          {[
            {
              icon: Layers,
              title: "Projects, organized",
              body: "Group work into projects with color, descriptions, and per-project boards.",
            },
            {
              icon: Kanban,
              title: "Kanban that flows",
              body: "Drag tasks across Todo, In Progress, and Done. Updates persist instantly.",
            },
            {
              icon: Zap,
              title: "Fast and focused",
              body: "Dark UI, no distractions, optimized for keyboard-first workflows.",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5"
            >
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-blue-500/15 text-blue-400">
                <f.icon className="h-4 w-4" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-100">
                {f.title}
              </h3>
              <p className="mt-1 text-sm text-slate-400">{f.body}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
