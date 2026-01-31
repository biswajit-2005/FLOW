import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user.js";
import Workspace from "../models/workspace.js";

const router = express.Router();

router.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;

  const hashed = await bcrypt.hash(password, 10);

  const workspace = await Workspace.create({
    name: `${name}'s Workspace`,
    members: [],
  });

  const user = await User.create({
    name,
    email,
    password: hashed,
    role: "Admin",
    workspaceId: workspace._id,
  });

  workspace.members.push(user._id);
  await workspace.save();

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

  res.json({ user, token });
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(400).json("User not found");

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(400).json("Invalid password");

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

  res.json({ user, token });
});

export default router;
