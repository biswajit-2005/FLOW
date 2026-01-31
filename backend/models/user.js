import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, enum: ["Admin", "Member"], default: "Member" },
  workspaceId: { type: mongoose.Schema.Types.ObjectId, ref: "Workspace" },
});

export default mongoose.model("User", userSchema);
