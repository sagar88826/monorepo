import { beforeAll, afterAll, afterEach } from "vitest";

// Skip server tests if MongoDB is not available
let mongoAvailable = false;

beforeAll(async () => {
  try {
    // Try to connect to test database with a short timeout
    const mongoose = await import("mongoose");
    const mongoUri = process.env.MONGODB_TEST_URI || "mongodb://localhost:27017/test-db";

    await Promise.race([
      mongoose.default.connect(mongoUri),
      new Promise((_, reject) => setTimeout(() => reject(new Error("Timeout")), 2000)),
    ]);

    mongoAvailable = true;
    console.log("MongoDB connected for tests");
  } catch (error) {
    console.warn("MongoDB not available, skipping server integration tests");
    mongoAvailable = false;
  }
});

afterEach(async () => {
  if (!mongoAvailable) return;

  try {
    const mongoose = await import("mongoose");
    const collections = mongoose.default.connection.collections;
    for (const key in collections) {
      const collection = collections[key];
      if (collection) {
        await collection.deleteMany({});
      }
    }
  } catch (error) {
    // Ignore cleanup errors
  }
});

afterAll(async () => {
  if (!mongoAvailable) return;

  try {
    const mongoose = await import("mongoose");
    await mongoose.default.disconnect();
  } catch (error) {
    // Ignore cleanup errors
  }
});

// Export for use in tests
export { mongoAvailable };
