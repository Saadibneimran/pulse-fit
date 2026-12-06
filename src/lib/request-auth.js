import "server-only";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

export async function getRequestSession() {
  return auth.api.getSession({ headers: await headers() });
}

export async function isWorkoutAdmin(session) {
  const configuredEmails = (process.env.WORKOUT_ADMIN_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);

  return Boolean(
    session?.user?.email &&
      session.user.emailVerified === true &&
      configuredEmails.includes(session.user.email.toLowerCase()),
  );
}
