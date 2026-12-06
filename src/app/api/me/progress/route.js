import { NextResponse } from "next/server";
import { getRequestSession } from "@/lib/request-auth";
import { getWorkout } from "@/lib/workouts";
import { addCompletion, getProgress } from "@/lib/user-workouts";

export async function GET(request) {
  try {
    const session = await getRequestSession();
    if (!session?.user?.id) return NextResponse.json({ error: "Sign in to view workout history." }, { status: 401 });

    const limit = new URL(request.url).searchParams.get("limit") ?? 100;
    const entries = await getProgress(session.user.id, limit);
    return NextResponse.json({
      entries: entries.map(({ _id, ...entry }) => ({ id: _id.toString(), ...entry })),
    }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Unable to load workout history:", error);
    return NextResponse.json({ error: "Unable to load workout history." }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const session = await getRequestSession();
    if (!session?.user?.id) return NextResponse.json({ error: "Sign in to record a workout." }, { status: 401 });

    const body = await request.json();
    const workoutId = typeof body?.workoutId === "string" ? body.workoutId.trim() : "";
    if (!workoutId) return NextResponse.json({ error: "A workout id is required." }, { status: 400 });

    const workout = await getWorkout(workoutId);
    if (!workout) return NextResponse.json({ error: "Workout not found." }, { status: 404 });

    const durationMinutes = body.durationMinutes === undefined
      ? workout.duration
      : Number(body.durationMinutes);
    if (!Number.isInteger(durationMinutes) || durationMinutes < 1 || durationMinutes > 600) {
      return NextResponse.json({ error: "Duration must be between 1 and 600 minutes." }, { status: 400 });
    }

    const note = typeof body.note === "string" ? body.note.trim().slice(0, 300) : "";
    const id = await addCompletion(session.user.id, workout, durationMinutes, note);
    return NextResponse.json({ completed: true, id }, { status: 201 });
  } catch (error) {
    console.error("Unable to record workout completion:", error);
    return NextResponse.json({ error: "Unable to record workout completion." }, { status: 500 });
  }
}
