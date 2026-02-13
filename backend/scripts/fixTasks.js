import mongoose from "mongoose";
import Task from "../models/task.js";

// Update this with your MongoDB connection string
const MONGO_URI = "mongodb://localhost:27017/yourDatabaseName";

async function fixTasks() {
  try {
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    const result = await Task.updateMany(
      { status: { $exists: false } },
      { $set: { status: "todo" } }
    );

    console.log(`✅ Updated ${result.modifiedCount} tasks to have status "todo".`);
    process.exit(0);
  } catch (err) {
    console.error("❌ Error updating tasks:", err);
    process.exit(1);
  }
}

fixTasks();
