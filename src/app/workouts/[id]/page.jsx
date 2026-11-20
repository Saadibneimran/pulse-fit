import Link from "next/link";
import { notFound } from "next/navigation";
import { getWorkoutById } from "../../data/workouts";

export default async function WorkoutDetailPage({ params }) {
  // `await` works on Next 14 and 15 (params is a Promise in 15)
  const { id } = await params;
  const workout = getWorkoutById(id);

  if (!workout) notFound();

  return (
    <main className="min-h-screen bg-stone-950 p-6">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/workouts"
          className="text-sm text-stone-400 hover:text-amber-400 transition-colors"
        >
          ← Back to workouts
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-2 text-xs font-mono text-stone-400">
          <span className="text-amber-400/90 font-medium">{workout.category}</span>
          <span className="text-stone-600">·</span>
          <span>{workout.level}</span>
          <span className="text-stone-600">·</span>
          <span>{workout.duration} mins</span>
          <span className="text-stone-600">·</span>
          <span>{workout.calories} kcal</span>
        </div>

        <h1 className="mt-3 text-4xl font-bold text-stone-100">
          {workout.title}
        </h1>

        <p className="mt-4 leading-relaxed text-stone-400">
          {workout.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {workout.targetMuscles.map((muscle) => (
            <span
              key={muscle}
              className="rounded-md border border-stone-800 bg-stone-900 px-2.5 py-1 text-xs text-stone-300"
            >
              {muscle}
            </span>
          ))}
        </div>

        <h2 className="mt-10 mb-4 text-xl font-semibold text-stone-100">
          Exercises
        </h2>

        <ol className="space-y-3">
          {workout.exercises.map((ex, i) => (
            <li
              key={ex.name}
              className="flex items-center justify-between rounded-xl border border-stone-800/80 bg-stone-900/60 p-4"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-800 text-sm font-mono text-amber-400">
                  {i + 1}
                </span>
                <span className="font-medium text-stone-100">{ex.name}</span>
              </div>
              <span className="font-mono text-sm text-stone-400">
                {ex.sets} × {ex.reps}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </main>
  );
}