import { NextResponse } from "next/server";
import { getRequestSession } from "@/lib/request-auth";
import { getFavoriteIds } from "@/lib/user-workouts";

export async function GET() {
  try {
    const session = await getRequestSession();
    if (!session?.user?.id) return NextResponse.json({ error: "Sign in to view favorites." }, { status: 401 });
    return NextResponse.json({ workoutIds: await getFavoriteIds(session.user.id) }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Unable to load favorites:", error);
    return NextResponse.json({ error: "Unable to load favorites." }, { status: 500 });
  }
}
