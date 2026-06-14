// One-command dev server: spins up an in-memory MongoDB, seeds it,
// then starts the WorkHub API — no external MongoDB install required.
import "dotenv/config";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import app from "./app.js";
import { seedDatabase } from "./seed.js";

const PORT = process.env.PORT || 5000;

const start = async () => {
  console.log("⏳ Starting in-memory MongoDB (first run downloads the engine)…");
  const mongod = await MongoMemoryServer.create({
    instance: { dbName: "workhub" },
  });
  const uri = mongod.getUri();
  await mongoose.connect(uri);
  console.log("✓ In-memory MongoDB ready");

  await seedDatabase();

  const server = app.listen(PORT, () =>
    console.log(`✓ WorkHub API running on http://localhost:${PORT}`)
  );

  const shutdown = async () => {
    console.log("\nShutting down…");
    server.close();
    await mongoose.disconnect();
    await mongod.stop();
    process.exit(0);
  };
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
};

start().catch((err) => {
  console.error("✗ Failed to start dev server:", err);
  process.exit(1);
});
