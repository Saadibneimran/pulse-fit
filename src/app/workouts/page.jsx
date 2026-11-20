import Link from "next/link";
import WorkoutCard from "../components/workouts";
import { workouts } from "../data/workouts";

export default function WorkoutsPage() {
  return (
    <main className="min-h-screen bg-stone-950 p-6">
      <h1 className="text-3xl font-bold text-white mb-8">Workouts</h1>

      {workouts.length === 0 ? (
        <p className="text-stone-400">No workouts available yet.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {workouts.map((workout) => (
            <Link
              key={workout.id}
              href={`/workouts/${workout.id}`}
              className="block"
            >
              <WorkoutCard workout={workout} />
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}