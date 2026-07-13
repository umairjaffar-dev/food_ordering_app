"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MdStorefront } from "react-icons/md";
import { BRANCHES } from "@/lib/mock-data/branches";

export default function AdminLoginPage() {
  const router = useRouter();
  const [branchId, setBranchId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!branchId) {
      setError("Please select a branch.");
      return;
    }

    if (password !== "admin") {
      setError("Invalid password.");
      return;
    }

    setError("");
    router.push("/branch/dashboard");
  }

  return (
    <main className="flex min-h-[70vh] w-full items-center justify-center px-4 py-8 sm:px-6">
      <div className="mx-auto w-full max-w-lg sm:min-w-96">
        <section className="flex w-full flex-col gap-4 rounded-2xl border border-border bg-surface p-4 sm:p-6">
          <div className="flex w-full items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent">
            <MdStorefront className="text-xl" />
          </span>
            <div className="min-w-0 flex-1">
            <h1 className="text-h3 text-foreground">Admin Login</h1>
            <p className="text-sm text-foreground-muted">Branch Manager access</p>
          </div>
        </div>

          <form onSubmit={handleSubmit} className="flex w-full flex-col gap-3">
            <label className="flex w-full flex-col gap-1.5 text-sm font-semibold text-foreground">
            Branch
            <select
              value={branchId}
              onChange={(event) => setBranchId(event.target.value)}
                className="block w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
            >
              <option value="">Select branch</option>
              {BRANCHES.map((branch) => (
                <option key={branch.id} value={branch.id}>
                  {branch.name}
                </option>
              ))}
            </select>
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
              Demo credential: password{" "}
              <span className="font-semibold text-foreground">admin</span>
            </p>
          </form>
        </section>
      </div>
    </main>
  );
}
