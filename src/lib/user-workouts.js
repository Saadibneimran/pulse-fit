import "server-only";
import { db } from "@/lib/mongodb";
import { getWorkoutsByIds } from "@/lib/workouts";

const favorites = db.collection("workoutFavorites");
const completions = db.collection("workoutCompletions");
let indexesReady;

async function ensureIndexes() {
  indexesReady ??= Promise.all([
    favorites.createIndex({ userId: 1, workoutId: 1 }, { unique: true }),
    favorites.createIndex({ userId: 1, createdAt: -1 }),
    completions.createIndex({ userId: 1, completedAt: -1 }),
  ]).catch((error) => {
    indexesReady = undefined;
    throw error;
  });
  await indexesReady;
}

export async function getFavoriteIds(userId) {
  await ensureIndexes();
  const rows = await favorites.find({ userId }).project({ workoutId: 1, _id: 0 }).toArray();
  return rows.map((row) => row.workoutId);
}

export async function addFavorite(userId, workoutId) {
  await ensureIndexes();
  await favorites.updateOne(
    { userId, workoutId },
    { $setOnInsert: { userId, workoutId, createdAt: new Date() } },
    { upsert: true },
  );
}

export async function removeFavorite(userId, workoutId) {
  await ensureIndexes();
  await favorites.deleteOne({ userId, workoutId });
}

export async function addCompletion(userId, workout, durationMinutes, note = "") {
  await ensureIndexes();
  const result = await completions.insertOne({
    userId,
    workoutId: workout.id,
    workoutTitle: workout.title,
    durationMinutes,
    note,
    completedAt: new Date(),
  });
  return result.insertedId.toString();
}

export async function getProgress(userId, limit = 100) {
  await ensureIndexes();
  return completions
    .find({ userId })
    .sort({ completedAt: -1 })
    .limit(Math.min(Math.max(Number(limit) || 100, 1), 100))
    .toArray();
}

function calculateStreak(days) {
  const completedDays = new Set(days);
  const today = new Date();
  const todayKey = today.toISOString().slice(0, 10);
  const yesterday = new Date(today);
  yesterday.setUTCDate(yesterday.getUTCDate() - 1);
  let cursor = completedDays.has(todayKey) ? today : yesterday;
  let streak = 0;

  while (completedDays.has(cursor.toISOString().slice(0, 10))) {
    streak += 1;
    cursor = new Date(cursor);
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  return streak;
}

export async function getDashboardData(userId) {
  await ensureIndexes();
  const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  const [favoriteIds, aggregate] = await Promise.all([
    getFavoriteIds(userId),
    completions.aggregate([
      { $match: { userId } },
      {
        $facet: {
          totals: [{ $group: { _id: null, count: { $sum: 1 }, minutes: { $sum: "$durationMinutes" } } }],
          lastSevenDays: [{ $match: { completedAt: { $gte: weekAgo } } }, { $count: "count" }],
          days: [
            { $group: { _id: { $dateToString: { format: "%Y-%m-%d", date: "$completedAt", timezone: "UTC" } } } },
            { $sort: { _id: -1 } },
            { $limit: 400 },
          ],
          recent: [{ $sort: { completedAt: -1 } }, { $limit: 8 }],
        },
      },
    ]).toArray(),
  ]);

  const result = aggregate[0] ?? {};
  const favoritesList = await getWorkoutsByIds(favoriteIds);
  const recentRows = result.recent ?? [];
  const recentWorkouts = await getWorkoutsByIds([...new Set(recentRows.map((row) => row.workoutId))]);
  const workoutsById = new Map(recentWorkouts.map((workout) => [workout.id, workout]));
  const totals = result.totals?.[0] ?? { count: 0, minutes: 0 };

  return {
    stats: {
      totalCompleted: totals.count ?? 0,
      totalMinutes: totals.minutes ?? 0,
      completedLastSevenDays: result.lastSevenDays?.[0]?.count ?? 0,
      currentStreak: calculateStreak((result.days ?? []).map((day) => day._id)),
      favoriteCount: favoriteIds.length,
    },
    favorites: favoritesList,
    recent: recentRows.map((row) => ({
      workout: workoutsById.get(row.workoutId) ?? { id: row.workoutId, title: row.workoutTitle },
      completedAt: row.completedAt,
      durationMinutes: row.durationMinutes,
      note: row.note,
    })),
  };
}
