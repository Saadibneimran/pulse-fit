"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import WorkoutCard from "./workouts";

async function readJson(response) {
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error || "Request failed.");
  return body;
}

export default function WorkoutExplorer({ featured = false }) {
  const { data: session, isPending } = useSession();
  const userId = session?.user?.id;
  const router = useRouter();
  const [workouts, setWorkouts] = useState([]);
  const [favoriteState, setFavoriteState] = useState({ userId: null, ids: new Set() });
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [level, setLevel] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const favoriteIds = favoriteState.userId === userId ? favoriteState.ids : new Set();

  useEffect(() => {
    let active = true;

    async function load() {
      setLoading(true);
      setError("");
      try {
        const response = await fetch("/api/workouts", { cache: "no-store" });
        const data = await readJson(response);
        if (active) setWorkouts(data.workouts);
      } catch (loadError) {
        if (active) setError(loadError.message || "Could not load workouts.");
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => { active = false; };
  }, []);

  useEffect(() => {
    let active = true;
    if (isPending || !userId) return () => { active = false; };

    fetch("/api/me/favorites", { cache: "no-store" })
      .then(readJson)
      .then((data) => { if (active) setFavoriteState({ userId, ids: new Set(data.workoutIds) }); })
      .catch(() => { if (active) setFavoriteState({ userId, ids: new Set() }); });

    return () => { active = false; };
  }, [isPending, userId]);

  const categories = useMemo(() => [...new Set(workouts.map((workout) => workout.category))].sort(), [workouts]);
  const levels = useMemo(() => [...new Set(workouts.map((workout) => workout.level))].sort(), [workouts]);
  const filteredWorkouts = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const result = workouts.filter((workout) => {
      const matchesSearch = !needle || [workout.title, workout.description, workout.category, ...(workout.targetMuscles || [])]
        .some((value) => String(value).toLowerCase().includes(needle));
      return matchesSearch && (category === "all" || workout.category === category) && (level === "all" || workout.level === level);
    });
    return featured ? result.slice(0, 3) : result;
  }, [workouts, query, category, level, featured]);

  async function toggleFavorite(workoutId) {
    if (!session?.user) {
      router.push(`/sign-in?callbackURL=${encodeURIComponent(window.location.pathname)}`);
      return;
    }

    const wasFavorite = favoriteIds.has(workoutId);
    setFavoriteState((current) => {
      const next = new Set(current.userId === userId ? current.ids : []);
      if (wasFavorite) next.delete(workoutId);
      else next.add(workoutId);
      return { userId, ids: next };
    });

    try {
      const response = await fetch(`/api/me/favorites/${encodeURIComponent(workoutId)}`, {
        method: wasFavorite ? "DELETE" : "PUT",
      });
      await readJson(response);
    } catch (toggleError) {
      setFavoriteState((current) => {
        const next = new Set(current.userId === userId ? current.ids : []);
        if (wasFavorite) next.add(workoutId);
        else next.delete(workoutId);
        return { userId, ids: next };
      });
      setError(toggleError.message || "Could not update saved workouts.");
    }
  }

  return (
    <section className={featured ? "" : "min-h-screen bg-stone-950 px-5 py-12 text-white sm:px-8 lg:px-12"}>
      <div className={featured ? "" : "mx-auto max-w-[1400px]"}>
        {!featured ? (
          <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">Find your next session</p>
              <h1 className="mt-3 text-4xl font-black sm:text-5xl">Workout library</h1>
              <p className="mt-3 text-stone-400">Search plans by name, focus, category, or level.</p>
            </div>
            <Link href="/dashboard" className="text-sm font-semibold text-amber-400 hover:text-amber-300">
              My progress →
            </Link>
          </div>
        ) : null}

        {!featured ? (
          <div className="mb-8 grid gap-3 rounded-xl border border-stone-800 bg-stone-900/60 p-4 sm:grid-cols-[minmax(0,1fr)_200px_200px]">
            <label className="sr-only" htmlFor="workout-search">Search workouts</label>
            <input
              id="workout-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search workouts or muscles"
              className="input input-bordered w-full bg-stone-950 text-white"
            />
            <label className="sr-only" htmlFor="workout-category">Category</label>
            <select id="workout-category" value={category} onChange={(event) => setCategory(event.target.value)} className="select select-bordered w-full bg-stone-950 text-white">
              <option value="all">All categories</option>
              {categories.map((value) => <option key={value} value={value}>{value}</option>)}
            </select>
            <label className="sr-only" htmlFor="workout-level">Level</label>
            <select id="workout-level" value={level} onChange={(event) => setLevel(event.target.value)} className="select select-bordered w-full bg-stone-950 text-white">
              <option value="all">All levels</option>
              {levels.map((value) => <option key={value} value={value}>{value}</option>)}
            </select>
          </div>
        ) : null}

        {error ? <p role="alert" className="mb-5 rounded-lg border border-red-900 bg-red-950/60 p-3 text-sm text-red-200">{error}</p> : null}
        {loading ? <p className="py-12 text-center text-stone-400">Loading workouts…</p> : null}
        {!loading && !error && filteredWorkouts.length === 0 ? <p className="py-12 text-center text-stone-400">No workouts match those filters.</p> : null}

        {!loading && filteredWorkouts.length > 0 ? (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredWorkouts.map((workout) => (
              <WorkoutCard
                key={workout.id}
                workout={workout}
                isFavorite={favoriteIds.has(workout.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
