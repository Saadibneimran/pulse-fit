import "server-only";
import { db } from "@/lib/mongodb";
import { workouts as starterWorkouts } from "@/app/data/workouts";

const workoutsCollection = db.collection("workouts");
const metadataCollection = db.collection("appMetadata");
const globalForMongo = globalThis;

function toWorkout(document) {
  if (!document) return null;
  const { _id, ...workout } = document;
  return { ...workout, id: String(_id) };
}

export async function seedStarterWorkouts() {
  globalForMongo.starterWorkoutSeedPromiseV2 ??= seedStarterWorkoutsOnce().catch((error) => {
    globalForMongo.starterWorkoutSeedPromiseV2 = undefined;
    throw error;
  });
  return globalForMongo.starterWorkoutSeedPromiseV2;
}

async function seedStarterWorkoutsOnce() {
  const marker = await metadataCollection.findOne({ _id: "starter-workouts-v2" });
  if (marker) return;

  const now = new Date();
  await workoutsCollection.bulkWrite(
    starterWorkouts.map(({ id, ...workout }) => ({
      updateOne: {
        filter: { _id: id },
        update: { $setOnInsert: { ...workout, createdAt: now, updatedAt: now } },
        upsert: true,
      },
    })),
    { ordered: true },
  );

  const previousImagePaths = {
    "1": "/workouts/full-body.jpg",
    "2": "/workouts/hiit.jpg",
    "3": "/workouts/upper-body.jpg",
  };
  await workoutsCollection.bulkWrite(
    starterWorkouts
      .filter((workout) => previousImagePaths[workout.id])
      .map((workout) => ({
        updateOne: {
          filter: { _id: workout.id, image: previousImagePaths[workout.id] },
          update: { $set: { image: workout.image, updatedAt: now } },
        },
      })),
    { ordered: true },
  );

  await metadataCollection.updateOne(
    { _id: "starter-workouts-v2" },
    { $setOnInsert: { createdAt: now } },
    { upsert: true },
  );
}

export async function listWorkouts({ query = "", category = "", level = "", limit = 100 } = {}) {
  await seedStarterWorkouts();

  const filter = {};
  if (category) filter.category = category;
  if (level) filter.level = level;
  if (query) {
    const safeQuery = query.slice(0, 80).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    filter.$or = [
      { title: { $regex: safeQuery, $options: "i" } },
      { description: { $regex: safeQuery, $options: "i" } },
      { category: { $regex: safeQuery, $options: "i" } },
      { targetMuscles: { $regex: safeQuery, $options: "i" } },
    ];
  }

  const boundedLimit = Math.min(Math.max(Number(limit) || 100, 1), 100);
  const documents = await workoutsCollection
    .find(filter)
    .sort({ title: 1 })
    .limit(boundedLimit)
    .toArray();

  return documents.map(toWorkout);
}

export async function getWorkout(id) {
  await seedStarterWorkouts();
  return toWorkout(await workoutsCollection.findOne({ _id: String(id) }));
}

export async function workoutExists(id) {
  await seedStarterWorkouts();
  return Boolean(await workoutsCollection.findOne({ _id: String(id) }, { projection: { _id: 1 } }));
}

export async function createWorkout(workout) {
  await seedStarterWorkouts();
  const now = new Date();
  await workoutsCollection.insertOne({
    _id: workout.id,
    ...workout,
    createdAt: now,
    updatedAt: now,
  });
  return getWorkout(workout.id);
}

export async function updateWorkout(id, workout) {
  await seedStarterWorkouts();
  const { id: _ignoredId, ...changes } = workout;
  const result = await workoutsCollection.findOneAndUpdate(
    { _id: String(id) },
    { $set: { ...changes, updatedAt: new Date() } },
    { returnDocument: "after" },
  );
  return toWorkout(result);
}

export async function deleteWorkout(id) {
  await seedStarterWorkouts();
  const result = await workoutsCollection.deleteOne({ _id: String(id) });
  return result.deletedCount > 0;
}

export async function getWorkoutsByIds(ids) {
  if (!ids.length) return [];
  await seedStarterWorkouts();
  const documents = await workoutsCollection.find({ _id: { $in: ids.map(String) } }).toArray();
  return documents.map(toWorkout);
}
