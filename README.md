## PulseFit backend

PulseFit uses the existing MongoDB database named `better-auth-db`. On the first workout API request after a catalog update, the seven starter plans from `src/app/data/workouts.js` are added to the `workouts` collection. Versioned `appMetadata` markers prevent the starter plans from being reseeded after that. Existing plan edits are kept; the one-time catalog update only replaces the three old broken image paths with the matching PNG paths. User data is stored separately in `workoutFavorites` and `workoutCompletions` collections.

Add this server-only setting to `.env.local` to enable workout plan management endpoints:

```env
WORKOUT_ADMIN_EMAILS=you@example.com
```

Use a comma-separated list for multiple administrators. The email must match the signed-in account, and that account must have a verified email. Without this setting, workout browsing, favorites, completion tracking, and the dashboard still work, but plan create/update/delete requests return `403`.

### API routes

- `GET /api/workouts` — list plans; accepts `q`, `category`, `level`, and `limit` query parameters.
- `GET /api/workouts/:id` — load one plan.
- `POST /api/workouts` — create a plan (admin only).
- `PATCH /api/workouts` — update a plan; body includes its `id` and complete workout fields (admin only).
- `DELETE /api/workouts?id=:id` — remove a plan (admin only).
- `GET /api/me/favorites` — list the signed-in user’s favorite IDs.
- `PUT` and `DELETE /api/me/favorites/:workoutId` — save or remove a favorite.
- `GET /api/me/progress` — read the signed-in user’s completion history.
- `POST /api/me/progress` — record a completion with `workoutId`, optional `durationMinutes`, and optional `note`.
- `GET /api/me/dashboard` — return that user’s favorite plans, recent sessions, totals, and streak.

Personal routes verify the Better Auth session on the server. Never put MongoDB or auth secrets in a `NEXT_PUBLIC_` environment variable.

Email verification uses Resend. Set `RESEND_API_KEY` and `RESEND_FROM_EMAIL` in `.env.local`. `RESEND_FROM_EMAIL` must use a sender address on a domain verified in Resend. The default `onboarding@resend.dev` sender is for Resend testing.
