import { NextResponse } from "next/server";
import { getWorkout } from "@/lib/workouts";

export async function GET(_request, { params }) {
  try {
    const { id } = await params;
    const workout = await getWorkout(id);
    if (!workout) return NextResponse.json({ error: "Workout not found." }, { status: 404 });
    return NextResponse.json({ workout }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Unable to load workout:", error);
    return NextResponse.json({ error: "Unable to load workout." }, { status: 500 });
  }
}
