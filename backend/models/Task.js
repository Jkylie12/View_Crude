import mongoose from "mongoose";

const TaskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  completed: { type: Boolean, default: false },
  status: {
    type: String,
    enum: ["todo", "doing", "done"],
    default: "todo",
  },
});

export default mongoose.model("Task", TaskSchema);
