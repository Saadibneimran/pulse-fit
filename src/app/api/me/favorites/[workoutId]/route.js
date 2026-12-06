import { NextResponse } from "next/server";
import { getRequestSession } from "@/lib/request-auth";
import { workoutExists } from "@/lib/workouts";
import { addFavorite, removeFavorite } from "@/lib/user-workouts";

export async function PUT(_request, { params }) {
  try {
    const session = await getRequestSession();
    if (!session?.user?.id) return NextResponse.json({ error: "Sign in to save workouts." }, { status: 401 });

    const { workoutId } = await params;
    if (!(await workoutExists(workoutId))) return NextResponse.json({ error: "Workout not found." }, { status: 404 });
    await addFavorite(session.user.id, workoutId);
    return NextResponse.json({ saved: true, workoutId });
  } catch (error) {
    console.error("Unable to save favorite:", error);
    return NextResponse.json({ error: "Unable to save favorite." }, { status: 500 });
  }
}

export async function DELETE(_request, { params }) {
  try {
    const session = await getRequestSession();
    if (!session?.user?.id) return NextResponse.json({ error: "Sign in to update favorites." }, { status: 401 });

    const { workoutId } = await params;
    await removeFavorite(session.user.id, workoutId);
    return NextResponse.json({ saved: false, workoutId });
  } catch (error) {
    console.error("Unable to remove favorite:", error);
    return NextResponse.json({ error: "Unable to remove favorite." }, { status: 500 });
  }
}
