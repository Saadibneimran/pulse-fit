import "server-only";
import { MongoClient } from "mongodb";

const mongoUri = process.env.BETTER_AUTH_DB_URL;

if (!mongoUri) {
  throw new Error("BETTER_AUTH_DB_URL is not configured.");
}

const globalForMongo = globalThis;

export const client =
  globalForMongo.mongoClient ?? new MongoClient(mongoUri, {
    serverSelectionTimeoutMS: 10000,
  });

if (!globalForMongo.mongoClient) {
  globalForMongo.mongoClient = client;
}

export const db = client.db("better-auth-db");
