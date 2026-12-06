"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Bookmark, CalendarCheck2, Clock3, Flame } from "lucide-react";
import { useSession } from "@/lib/auth-client";
import WorkoutCard from "./workouts";

async function readJson(response) {
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error || "Request failed.");
  return body;
}

function formatDate(value) {
  return new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(new Date(value));
}

export default function Dashboard() {
  const { data: session, isPending } = useSession();
  const userId = session?.user?.id;
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isPending || !userId) return undefined;
    let active = true;
    fetch("/api/me/dashboard", { cache: "no-store" })
      .then(readJson)
      .then((result) => { if (active) { setData(result); setError(""); } })
      .catch((loadError) => { if (active) setError(loadError.message || "Could not load your dashboard."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [isPending, userId]);

  async function removeFavorite(workoutId) {
    try {
      await readJson(await fetch(`/api/me/favorites/${encodeURIComponent(workoutId)}`, { method: "DELETE" }));
      const response = await readJson(await fetch("/api/me/dashboard", { cache: "no-store" }));
      setData(response);
    } catch (removeError) {
      setError(removeError.message || "Could not remove that saved workout.");
    }
  }

  if (isPending) {
    return <main className="min-h-screen bg-stone-950 p-10 text-center text-stone-300">Loading your progress…</main>;
  }

  if (!userId) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-stone-950 px-5 text-center text-white">
        <div className="max-w-lg rounded-2xl border border-stone-800 bg-stone-900 p-8">
          <h1 className="text-3xl font-black">Your fitness dashboard</h1>
          <p className="mt-3 text-stone-400">Sign in to save workouts and keep your completion history.</p>
          <Link href="/sign-in?callbackURL=%2Fdashboard" className="btn mt-6 border-0 bg-amber-500 text-stone-950 hover:bg-amber-400">Sign in</Link>
        </div>
      </main>
    );
  }

  if (loading) {
    return <main className="min-h-screen bg-stone-950 p-10 text-center text-stone-300">Loading your progress…</main>;
  }

  const stats = data?.stats ?? {};

  return (
    <main className="min-h-screen bg-stone-950 px-5 py-12 text-white sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1400px]">
        <header className="mb-9 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">Your training, in one place</p>
            <h1 className="mt-3 text-4xl font-black sm:text-5xl">Welcome, {session.user.name || "athlete"}</h1>
            <p className="mt-3 text-stone-400">Every completed session is another step forward.</p>
          </div>
          <Link href="/workouts" className="btn border-0 bg-emerald-600 text-white hover:bg-emerald-500">Find a workout</Link>
        </header>

        {error ? <p role="alert" className="mb-6 rounded-lg border border-red-900 bg-red-950/60 p-3 text-sm text-red-200">{error}</p> : null}

        <section aria-label="Progress summary" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Stat icon={<CalendarCheck2 />} label="Workouts completed" value={stats.totalCompleted ?? 0} detail={`${stats.completedLastSevenDays ?? 0} in the last 7 days`} />
          <Stat icon={<Clock3 />} label="Minutes trained" value={stats.totalMinutes ?? 0} />
          <Stat icon={<Flame />} label="Current streak" value={`${stats.currentStreak ?? 0} days`} />
          <Stat icon={<Bookmark />} label="Saved workouts" value={stats.favoriteCount ?? 0} />
        </section>

        <section className="mt-12">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div><h2 className="text-2xl font-bold">Saved workouts</h2><p className="mt-1 text-sm text-stone-400">Your personal shortlist.</p></div>
          </div>
          {data?.favorites?.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {data.favorites.map((workout) => <WorkoutCard key={workout.id} workout={workout} isFavorite onToggleFavorite={removeFavorite} />)}
            </div>
          ) : <EmptyPanel text="No saved workouts yet. Bookmark a plan from the workout library." />}
        </section>

        <section className="mt-12">
          <div className="mb-5"><h2 className="text-2xl font-bold">Recent sessions</h2><p className="mt-1 text-sm text-stone-400">Your latest completed workouts.</p></div>
          {data?.recent?.length ? (
            <div className="overflow-hidden rounded-xl border border-stone-800">
              <ul className="divide-y divide-stone-800">
                {data.recent.map((entry, index) => (
                  <li key={`${entry.workout.id}-${entry.completedAt}-${index}`} className="flex flex-wrap items-center justify-between gap-3 bg-stone-900/60 p-4 sm:px-6">
                    <div><p className="font-semibold">{entry.workout.title}</p><p className="mt-1 text-xs text-stone-400">{formatDate(entry.completedAt)}{entry.note ? ` · ${entry.note}` : ""}</p></div>
                    <span className="rounded-full bg-stone-800 px-3 py-1 text-xs text-stone-300">{entry.durationMinutes} min</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : <EmptyPanel text="Complete a workout to start building your history and streak." />}
        </section>
      </div>
    </main>
  );
}

function Stat({ icon, label, value, detail }) {
  return (
    <div className="rounded-xl border border-stone-800 bg-stone-900/70 p-5">
      <div className="flex items-center justify-between text-stone-400"><span className="text-sm">{label}</span><span className="text-amber-400">{icon}</span></div>
      <p className="mt-4 text-3xl font-black text-white">{value}</p>
      {detail ? <p className="mt-1 text-xs text-stone-500">{detail}</p> : null}
    </div>
  );
}

function EmptyPanel({ text }) {
  return <div className="rounded-xl border border-dashed border-stone-700 bg-stone-900/30 p-8 text-center text-sm text-stone-400">{text}</div>;
}
