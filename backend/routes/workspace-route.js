import express from "express";
import Workspace from "../models/workspace.js";
import { protect } from "../middleware/auth-middleware.js";
import { isAdmin } from "../middleware/role-middleware.js";
import User from "../models/user.js";
import bcrypt from "bcryptjs";

const router = express.Router();

router.get("/", protect, async (req, res) => {
  const workspace = await Workspace.findById(req.user.workspaceId)
    .populate("members")
    .populate({
      path: "projects",
      populate: { path: "tasks" },
    });

  res.json(workspace);
});

router.put("/", protect, isAdmin, async (req, res) => {
  const { name } = req.body;
  const workspace = await Workspace.findByIdAndUpdate(
    req.user.workspaceId,
    { name },
    { new: true }
  );
  res.json(workspace);
});

router.post("/invite", protect, isAdmin, async (req, res) => {
  const { email, role } = req.body;

  const hashed = await bcrypt.hash("123456", 10); // temp password

  const user = await User.create({
    email,
    password: hashed,
    role,
    workspaceId: req.user.workspaceId,
  });

  await Workspace.findByIdAndUpdate(req.user.workspaceId, {
    $push: { members: user._id },
  });

  res.json(user);
});
export default router;
