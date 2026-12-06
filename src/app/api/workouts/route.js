import { NextResponse } from "next/server";
import { createWorkout, deleteWorkout, listWorkouts, updateWorkout } from "@/lib/workouts";
import { getRequestSession, isWorkoutAdmin } from "@/lib/request-auth";
import { db } from "@/lib/mongodb";

function validateWorkout(input, { includeId = false } = {}) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { error: "Send a workout object." };
  }

  const title = typeof input.title === "string" ? input.title.trim() : "";
  const category = typeof input.category === "string" ? input.category.trim() : "";
  const level = typeof input.level === "string" ? input.level.trim() : "";
  const duration = Number(input.duration);
  const calories = Number(input.calories);
  const description = typeof input.description === "string" ? input.description.trim() : "";
  const targetMuscles = Array.isArray(input.targetMuscles)
    ? input.targetMuscles.filter((value) => typeof value === "string").map((value) => value.trim()).filter(Boolean).slice(0, 12)
    : [];
  const exercises = Array.isArray(input.exercises)
    ? input.exercises.slice(0, 40).map((exercise) => ({
        name: typeof exercise?.name === "string" ? exercise.name.trim() : "",
        sets: Number(exercise?.sets),
        reps: typeof exercise?.reps === "string" ? exercise.reps.trim() : String(exercise?.reps ?? ""),
      }))
    : [];

  if (!title || title.length > 120 || !category || category.length > 60 || !level || level.length > 40) {
    return { error: "Title, category, and level are required and must be within their length limits." };
  }
  if (!Number.isInteger(duration) || duration < 1 || duration > 600 || !Number.isFinite(calories) || calories < 0 || calories > 10000) {
    return { error: "Duration or calories are outside the allowed range." };
  }
  if (!description || description.length > 3000 || targetMuscles.length === 0 || exercises.length === 0) {
    return { error: "Description, target muscles, and at least one exercise are required." };
  }
  if (exercises.some((exercise) => !exercise.name || exercise.name.length > 120 || !Number.isInteger(exercise.sets) || exercise.sets < 1 || exercise.sets > 100 || !exercise.reps || exercise.reps.length > 50)) {
    return { error: "Each exercise needs a name, valid set count, and reps." };
  }

  const id = includeId
    ? (typeof input.id === "string" ? input.id.trim() : "")
    : undefined;
  if (includeId && (!id || id.length > 100 || !/^[a-zA-Z0-9_-]+$/.test(id))) {
    return { error: "Workout id may contain only letters, numbers, hyphens, and underscores." };
  }

  const workout = {
    ...(id ? { id } : {}),
    title,
    category,
    level,
    duration,
    calories,
    tagline: typeof input.tagline === "string" ? input.tagline.trim().slice(0, 180) : "",
    description,
    targetMuscles,
    image: typeof input.image === "string" ? input.image.trim().slice(0, 500) : "",
    exercises,
  };
  return { workout };
}

async function adminSession() {
  const session = await getRequestSession();
  return (await isWorkoutAdmin(session)) ? session : null;
}

export async function GET(request) {
  try {
    const params = new URL(request.url).searchParams;
    const workouts = await listWorkouts({
      query: params.get("q") ?? "",
      category: params.get("category") ?? "",
      level: params.get("level") ?? "",
      limit: params.get("limit") ?? 100,
    });
    return NextResponse.json({ workouts }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Unable to load workouts:", error);
    return NextResponse.json({ error: "Unable to load workouts." }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    if (!(await adminSession())) {
      return NextResponse.json({ error: "Workout admin access is required." }, { status: 403 });
    }

    const body = await request.json();
    const validation = validateWorkout(body);
    if (validation.error) return NextResponse.json({ error: validation.error }, { status: 400 });

    const generatedId = validation.workout.title
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 80);
    const workout = await createWorkout({ ...validation.workout, id: generatedId || `workout-${Date.now()}` });
    return NextResponse.json({ workout }, { status: 201 });
  } catch (error) {
    if (error?.code === 11000) {
      return NextResponse.json({ error: "A workout with that id already exists." }, { status: 409 });
    }
    console.error("Unable to create workout:", error);
    return NextResponse.json({ error: "Unable to create workout." }, { status: 500 });
  }
}

export async function PATCH(request) {
  try {
    if (!(await adminSession())) {
      return NextResponse.json({ error: "Workout admin access is required." }, { status: 403 });
    }

    const body = await request.json();
    const validation = validateWorkout(body, { includeId: true });
    if (validation.error) return NextResponse.json({ error: validation.error }, { status: 400 });

    const workout = await updateWorkout(validation.workout.id, validation.workout);
    if (!workout) return NextResponse.json({ error: "Workout not found." }, { status: 404 });
    return NextResponse.json({ workout });
  } catch (error) {
    console.error("Unable to update workout:", error);
    return NextResponse.json({ error: "Unable to update workout." }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    if (!(await adminSession())) {
      return NextResponse.json({ error: "Workout admin access is required." }, { status: 403 });
    }

    const id = new URL(request.url).searchParams.get("id")?.trim();
    if (!id) return NextResponse.json({ error: "A workout id is required." }, { status: 400 });

    const deleted = await deleteWorkout(id);
    if (!deleted) return NextResponse.json({ error: "Workout not found." }, { status: 404 });
    await db.collection("workoutFavorites").deleteMany({ workoutId: id });
    return NextResponse.json({ deleted: true, id });
  } catch (error) {
    console.error("Unable to delete workout:", error);
    return NextResponse.json({ error: "Unable to delete workout." }, { status: 500 });
  }
}
