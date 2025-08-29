// MongoDB initialization script
db = db.getSiblingDB("mern_app");

// Create collections
db.createCollection("users");
db.createCollection("posts");
db.createCollection("files");

// Create indexes
db.users.createIndex({ email: 1 }, { unique: true });
db.posts.createIndex({ authorId: 1 });
db.posts.createIndex({ createdAt: -1 });
db.files.createIndex({ filename: 1 }, { unique: true });

// Insert sample data
db.users.insertMany([
  {
    _id: ObjectId(),
    name: "Admin User",
    email: "admin@example.com",
    password: "$2b$10$rQZ8kJZjZjZjZjZjZjZjZeJ8kJZjZjZjZjZjZjZjZjZjZjZjZjZjZ", // hashed 'password'
    role: "admin",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: ObjectId(),
    name: "Test User",
    email: "user@example.com",
    password: "$2b$10$rQZ8kJZjZjZjZjZjZjZjZeJ8kJZjZjZjZjZjZjZjZjZjZjZjZjZjZ", // hashed 'password'
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]);

db.posts.insertMany([
  {
    _id: ObjectId(),
    title: "Welcome to MERN Stack",
    content: "This is a sample post to demonstrate the MERN stack with tRPC integration.",
    published: true,
    authorId: db.users.findOne({ email: "admin@example.com" })._id,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: ObjectId(),
    title: "Getting Started with tRPC",
    content: "tRPC provides end-to-end type safety for your API calls.",
    published: true,
    authorId: db.users.findOne({ email: "admin@example.com" })._id,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]);

print("Database initialized successfully!");
