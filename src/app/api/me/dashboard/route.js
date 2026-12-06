import { NextResponse } from "next/server";
import { getRequestSession } from "@/lib/request-auth";
import { getDashboardData } from "@/lib/user-workouts";

export async function GET() {
  try {
    const session = await getRequestSession();
    if (!session?.user?.id) return NextResponse.json({ error: "Sign in to view your dashboard." }, { status: 401 });
    return NextResponse.json(await getDashboardData(session.user.id), { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Unable to load dashboard:", error);
    return NextResponse.json({ error: "Unable to load your dashboard." }, { status: 500 });
  }
}
