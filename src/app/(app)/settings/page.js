"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { User, Lock, LogOut } from "lucide-react";
import { Card } from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { useAuth } from "@/context/AuthContext";
import { updateProfile, changePassword } from "@/services/authService";

function ProfileSection() {
  const { user, logout } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await updateProfile({ name, email });
      toast.success("Profile updated. Please sign in again with the new details.");
      logout();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="p-6">
      <div className="flex items-center gap-3">
        <div className="grid h-9 w-9 place-items-center rounded-lg bg-blue-500/15 text-blue-300 border border-blue-500/30">
          <User className="h-4 w-4" />
        </div>
        <div>
          <h3 className="text-base font-semibold">Profile</h3>
          <p className="text-xs text-slate-400">
            Update your name and email. You&apos;ll be signed out so you can sign in again.
          </p>
        </div>
      </div>
      <form onSubmit={onSubmit} className="mt-5 grid gap-4 sm:grid-cols-2">
        <Input
          label="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <div className="sm:col-span-2 flex justify-end">
          <Button type="submit" loading={loading}>
            Save changes
          </Button>
        </div>
      </form>
    </Card>
  );
}

function PasswordSection() {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  async function onSubmit(e) {
    e.preventDefault();
    const errs = {};
    if (!current) errs.current = "Required";
    if (!next || next.length < 6) errs.next = "Min 6 characters";
    if (next !== confirm) errs.confirm = "Passwords don't match";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setLoading(true);
    try {
      await changePassword({ currentPassword: current, newPassword: next });
      toast.success("Password changed");
      setCurrent("");
      setNext("");
      setConfirm("");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to change password");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="p-6">
      <div className="flex items-center gap-3">
        <div className="grid h-9 w-9 place-items-center rounded-lg bg-amber-500/15 text-amber-300 border border-amber-500/30">
          <Lock className="h-4 w-4" />
        </div>
        <div>
          <h3 className="text-base font-semibold">Change password</h3>
          <p className="text-xs text-slate-400">
            Use a strong password you don&apos;t use anywhere else.
          </p>
        </div>
      </div>
      <form onSubmit={onSubmit} className="mt-5 space-y-4 max-w-md">
        <Input
          label="Current password"
          type="password"
          value={current}
          onChange={(e) => setCurrent(e.target.value)}
          error={errors.current}
        />
        <Input
          label="New password"
          type="password"
          value={next}
          onChange={(e) => setNext(e.target.value)}
          error={errors.next}
          hint="At least 6 characters"
        />
        <Input
          label="Confirm new password"
          type="password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          error={errors.confirm}
        />
        <div className="flex justify-end">
          <Button type="submit" loading={loading}>
            Update password
          </Button>
        </div>
      </form>
    </Card>
  );
}

function SignOutSection() {
  const { logout } = useAuth();
  return (
    <Card className="p-6">
      <div className="flex items-center gap-3">
        <div className="grid h-9 w-9 place-items-center rounded-lg bg-slate-700/40 text-slate-200 border border-slate-700">
          <LogOut className="h-4 w-4" />
        </div>
        <div className="flex-1">
          <h3 className="text-base font-semibold">Sign out</h3>
          <p className="text-xs text-slate-400">
            End your session on this device.
          </p>
        </div>
        <Button variant="outline" onClick={logout}>
          Sign out
        </Button>
      </div>
    </Card>
  );
}

export default function SettingsPage() {
  return (
    <div className="max-w-3xl space-y-6">
      <header>
        <h2 className="text-2xl font-semibold tracking-tight">Settings</h2>
        <p className="mt-1 text-sm text-slate-400">
          Manage your account and security.
        </p>
      </header>
      <ProfileSection />
      <PasswordSection />
      <SignOutSection />
    </div>
  );
}
