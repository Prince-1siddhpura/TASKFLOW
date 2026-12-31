import { useEffect, useState } from "react";

interface HealthResponse {
  status: string;
  service: string;
  timestamp: string;
}

export default function App() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const apiBase = import.meta.env.VITE_API_URL || "";

    fetch(`${apiBase}/api/health`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<HealthResponse>;
      })
      .then((data) => setHealth(data))
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : "Backend not reachable");
      });
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-xl">
        <span className="inline-block rounded-full bg-indigo-500/15 px-3 py-1 text-xs font-medium text-indigo-300">
          React + TypeScript + Tailwind CSS
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-white">
          TaskFlow
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Frontend and backend are configured with TypeScript.
        </p>

        <div className="mt-6 rounded-xl border border-slate-800 bg-slate-950/60 p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Backend API Status
          </p>
          {health ? (
            <p className="mt-1 text-sm font-medium text-emerald-400">
              Connected ({health.service})
            </p>
          ) : error ? (
            <p className="mt-1 text-sm text-amber-400">
              Offline ({error}) — start backend with <code>npm run dev</code>
            </p>
          ) : (
            <p className="mt-1 text-sm text-slate-400">Checking backend...</p>
          )}
        </div>
      </div>
    </main>
  );
}
