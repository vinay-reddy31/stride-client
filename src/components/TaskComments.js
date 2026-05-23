"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Trash2, Send } from "lucide-react";
import Avatar from "@/components/ui/Avatar";
import Button from "@/components/ui/Button";
import { useAuth } from "@/context/AuthContext";
import { listComments, createComment, deleteComment } from "@/services/taskService";
import { relativeTime } from "@/lib/utils";

export default function TaskComments({ taskId }) {
  const { user } = useAuth();
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [draft, setDraft] = useState("");
  const [posting, setPosting] = useState(false);

  useEffect(() => {
    if (!taskId) return;
    let cancelled = false;
    async function load() {
      try {
        const data = await listComments(taskId);
        if (!cancelled) setComments(data);
      } catch (err) {
        if (!cancelled)
          toast.error(err.response?.data?.message || "Failed to load comments");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [taskId]);

  async function onSubmit(e) {
    e.preventDefault();
    const body = draft.trim();
    if (!body) return;
    setPosting(true);
    try {
      const c = await createComment(taskId, body);
      setComments((prev) => [...prev, c]);
      setDraft("");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to post comment");
    } finally {
      setPosting(false);
    }
  }

  async function onDelete(id) {
    try {
      await deleteComment(id);
      setComments((prev) => prev.filter((c) => c._id !== id));
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete");
    }
  }

  return (
    <div className="border-t border-slate-800 pt-4">
      <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
        Comments {comments.length > 0 && <span className="text-slate-500">· {comments.length}</span>}
      </h4>

      <div className="mt-3 space-y-3 max-h-56 overflow-y-auto pr-1">
        {loading ? (
          <p className="text-xs text-slate-500">Loading…</p>
        ) : comments.length === 0 ? (
          <p className="text-xs text-slate-500">
            No comments yet. Start the conversation.
          </p>
        ) : (
          comments.map((c) => (
            <div key={c._id} className="flex items-start gap-2">
              <Avatar name={c.authorName} className="h-7 w-7 text-[10px]" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs">
                    <span className="font-semibold text-slate-200">{c.authorName}</span>{" "}
                    <span className="text-slate-500">· {relativeTime(c.createdAt)}</span>
                  </p>
                  {String(c.createdBy) === String(user?.id) && (
                    <button
                      onClick={() => onDelete(c._id)}
                      className="text-slate-500 hover:text-red-400"
                      aria-label="Delete comment"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  )}
                </div>
                <p className="mt-0.5 text-sm text-slate-200 whitespace-pre-wrap">
                  {c.body}
                </p>
              </div>
            </div>
          ))
        )}
      </div>

      <form onSubmit={onSubmit} className="mt-3 flex items-start gap-2">
        <Avatar name={user?.name} className="h-7 w-7 text-[10px] shrink-0" />
        <div className="flex-1">
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={2}
            placeholder="Add a comment…"
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                onSubmit(e);
              }
            }}
            className="w-full rounded-lg border border-slate-700 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:border-blue-500 resize-none"
          />
          <div className="mt-1 flex items-center justify-between">
            <p className="text-[11px] text-slate-500">⌘/Ctrl + Enter to post</p>
            <Button type="submit" size="sm" loading={posting} disabled={!draft.trim()}>
              <Send className="h-3 w-3" /> Post
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
