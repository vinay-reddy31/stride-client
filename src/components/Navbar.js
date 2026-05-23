"use client";

import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Avatar from "@/components/ui/Avatar";

function titleFromPath(path) {
  if (path.startsWith("/dashboard")) return "Dashboard";
  if (path.startsWith("/projects")) return "Projects";
  return "Stride";
}

export default function Navbar({ title }) {
  const pathname = usePathname();
  const { user } = useAuth();
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-slate-800 bg-slate-950/80 px-5 backdrop-blur">
      <div>
        <h1 className="text-base font-semibold tracking-tight">
          {title || titleFromPath(pathname)}
        </h1>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden sm:block text-right">
          <p className="text-xs text-slate-400">{user?.email}</p>
        </div>
        <Avatar name={user?.name} />
      </div>
    </header>
  );
}
