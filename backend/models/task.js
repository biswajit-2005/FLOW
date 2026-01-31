import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  title: String,
  status: { type: String, enum: ["To Do", "In Progress", "Done"] },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  projectId: { type: mongoose.Schema.Types.ObjectId, ref: "Project" },
});

export default mongoose.model("Task", taskSchema);
