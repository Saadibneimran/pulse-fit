"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bookmark, CheckCircle2 } from "lucide-react";
import toast from "react-hot-toast";
import { useSession } from "@/lib/auth-client";

async function readJson(response) {
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error || "Request failed.");
  return body;
}

export default function WorkoutDetail({ id }) {
  const { data: session, isPending } = useSession();
  const userId = session?.user?.id;
  const router = useRouter();
  const [workout, setWorkout] = useState(null);
  const [loading, setLoading] = useState(true);
  const [favorite, setFavorite] = useState(false);
  const [minutes, setMinutes] = useState("");
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(`/api/workouts/${encodeURIComponent(id)}`, { cache: "no-store" })
      .then(readJson)
      .then((data) => {
        if (!active) return;
        setWorkout(data.workout);
        setMinutes(String(data.workout.duration));
      })
      .catch((error) => { if (active) toast.error(error.message || "Could not load workout."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);

  useEffect(() => {
    let active = true;
    if (isPending || !userId) return () => { active = false; };
    fetch("/api/me/favorites", { cache: "no-store" })
      .then(readJson)
      .then((data) => { if (active) setFavorite(data.workoutIds.includes(id)); })
      .catch(() => {});
    return () => { active = false; };
  }, [id, isPending, userId]);

  async function toggleFavorite() {
    if (!session?.user) {
      router.push(`/sign-in?callbackURL=${encodeURIComponent(window.location.pathname)}`);
      return;
    }
    const next = !favorite;
    setFavorite(next);
    try {
      await readJson(await fetch(`/api/me/favorites/${encodeURIComponent(id)}`, { method: next ? "PUT" : "DELETE" }));
    } catch (error) {
      setFavorite(!next);
      toast.error(error.message || "Could not update saved workout.");
    }
  }

  async function markComplete(event) {
    event.preventDefault();
    if (!session?.user) {
      router.push(`/sign-in?callbackURL=${encodeURIComponent(window.location.pathname)}`);
      return;
    }
    setSaving(true);
    try {
      await readJson(await fetch("/api/me/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ workoutId: id, durationMinutes: Number(minutes), note }),
      }));
      setNote("");
      toast.success("Workout added to your progress!");
    } catch (error) {
      toast.error(error.message || "Could not save workout completion.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <main className="min-h-screen bg-stone-950 p-8 text-center text-stone-300">Loading workout…</main>;
  if (!workout) return <main className="min-h-screen bg-stone-950 p-8 text-center text-white"><h1 className="text-3xl font-bold">Workout not found</h1><Link className="mt-5 inline-block text-amber-400" href="/workouts">Back to workouts</Link></main>;

  return (
    <main className="min-h-screen bg-stone-950 px-5 py-10 text-stone-100 sm:px-8">
      <article className="mx-auto max-w-4xl">
        <Link href="/workouts" className="text-sm text-stone-400 transition hover:text-amber-400">← Back to workouts</Link>
        <div className="mt-6 rounded-2xl border border-stone-800 bg-stone-900/70 p-6 sm:p-9">
          <div className="flex flex-wrap items-start justify-between gap-5">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-stone-400">
                <span className="text-amber-400">{workout.category}</span><span>·</span><span>{workout.level}</span><span>·</span><span>{workout.duration} mins</span><span>·</span><span>{workout.calories} kcal</span>
              </div>
              <h1 className="mt-3 text-4xl font-black">{workout.title}</h1>
            </div>
            <button onClick={toggleFavorite} type="button" aria-pressed={favorite} className="btn btn-outline border-stone-700 text-stone-100">
              <Bookmark className={`h-4 w-4 ${userId && favorite ? "fill-amber-400 text-amber-400" : ""}`} />
              {userId && favorite ? "Saved" : "Save workout"}
            </button>
          </div>
          <p className="mt-5 max-w-3xl leading-7 text-stone-400">{workout.description}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {(workout.targetMuscles || []).map((muscle) => <span key={muscle} className="rounded-full border border-stone-700 px-3 py-1 text-xs text-stone-300">{muscle}</span>)}
          </div>

          <h2 className="mb-4 mt-10 text-xl font-bold">Exercise plan</h2>
          <ol className="space-y-3">
            {(workout.exercises || []).map((exercise, index) => (
              <li key={`${exercise.name}-${index}`} className="flex items-center justify-between gap-4 rounded-xl border border-stone-800 bg-stone-950/60 p-4">
                <span className="flex items-center gap-4"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-800 font-mono text-amber-400">{index + 1}</span><span>{exercise.name}</span></span>
                <span className="font-mono text-sm text-stone-400">{exercise.sets} × {exercise.reps}</span>
              </li>
            ))}
          </ol>
        </div>

        <form onSubmit={markComplete} className="mt-6 rounded-2xl border border-emerald-900/60 bg-emerald-950/20 p-6 sm:p-8">
          <div className="flex items-center gap-3"><CheckCircle2 className="h-6 w-6 text-emerald-400" /><h2 className="text-xl font-bold">Log this workout</h2></div>
          <p className="mt-2 text-sm text-stone-400">Record your session to update your streak and progress stats.</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-[180px_minmax(0,1fr)_auto] sm:items-end">
            <label className="form-control gap-2 text-sm text-stone-300">Minutes trained
              <input type="number" min="1" max="600" required value={minutes} onChange={(event) => setMinutes(event.target.value)} className="input input-bordered bg-stone-950 text-white" />
            </label>
            <label className="form-control gap-2 text-sm text-stone-300">Session note (optional)
              <input value={note} maxLength={300} onChange={(event) => setNote(event.target.value)} placeholder="How did it feel?" className="input input-bordered bg-stone-950 text-white" />
            </label>
            <button type="submit" disabled={saving} className="btn border-0 bg-emerald-600 text-white hover:bg-emerald-500">{saving ? "Saving…" : "Mark complete"}</button>
          </div>
          {!session?.user && !isPending ? <p className="mt-3 text-xs text-stone-500">Sign in to save favorites and track your progress.</p> : null}
        </form>
        <Link href="/dashboard" className="mt-6 inline-block text-sm font-semibold text-amber-400 hover:text-amber-300">View your progress →</Link>
      </article>
    </main>
  );
}
