import mongoose from "mongoose";

const cached = globalThis.mongooseConnection ?? {
  connection: null,
  promise: null
};
globalThis.mongooseConnection = cached;

export default async function connectToDatabase() {
  if (cached.connection) return cached.connection;

  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not configured.");

  if (!cached.promise) {
    cached.promise = mongoose.connect(uri).then((instance) => instance);
  }

  cached.connection = await cached.promise;
  return cached.connection;
}
