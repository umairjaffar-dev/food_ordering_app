"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MdAdminPanelSettings } from "react-icons/md";

export default function SuperAdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (username.trim() !== "Super Admin" || password !== "superadmin") {
      setError("Invalid username or password.");
      return;
    }

    setError("");
    router.push("/admin/dashboard");
  }

  return (
    <main className="flex min-h-[70vh] w-full items-center justify-center px-4 py-8 sm:px-6">
      <div className="mx-auto w-full max-w-lg sm:min-w-96">
        <section className="w-full rounded-2xl border border-border bg-surface p-4 sm:p-6">
          <div className="flex w-full items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
              <MdAdminPanelSettings className="text-xl" />
            </span>
            <div className="min-w-0 flex-1">
              <h1 className="text-h3 text-foreground">Super Admin Login</h1>
              <p className="text-sm text-foreground-muted">Super user access</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-4 flex w-full flex-col gap-4">
            <label className="flex w-full flex-col gap-1.5 text-sm font-semibold text-foreground">
              Username
              <input
                type="text"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                placeholder="Super Admin"
                className="block w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none transition placeholder:text-foreground-muted focus:border-accent focus:ring-2 focus:ring-accent/20"
              />
            </label>

            <label className="flex w-full flex-col gap-1.5 text-sm font-semibold text-foreground">
              Password
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter password"
                className="block w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none transition placeholder:text-foreground-muted focus:border-accent focus:ring-2 focus:ring-accent/20"
              />
            </label>

            {error && (
              <p className="rounded-xl border border-danger/40 bg-danger/10 px-3 py-2 text-sm text-danger">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="brand-gradient w-full rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition active:scale-95"
            >
              Sign in
            </button>

            <p className="text-xs leading-5 text-foreground-muted">
              Demo credential: username{" "}
              <span className="font-semibold text-foreground">Super Admin</span>, password{" "}
              <span className="font-semibold text-foreground">superadmin</span>
            </p>
          </form>
        </section>
      </div>
    </main>
  );
}
