import { Suspense } from "react";
import WorkoutDetail from "@/app/components/WorkoutDetail";

export default function WorkoutDetailPage({ params }) {
  return (
    <Suspense fallback={<main className="min-h-screen bg-stone-950 p-8 text-center text-stone-300">Loading workout…</main>}>
      <WorkoutFromParams params={params} />
    </Suspense>
  );
}

async function WorkoutFromParams({ params }) {
  const { id } = await params;
  return <WorkoutDetail id={id} />;
}
