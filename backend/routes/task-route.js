import express from "express";
import Task from "../models/task.js";
import Project from "../models/project.js";
import { protect } from "../middleware/auth-middleware.js";

const router = express.Router();

router.post("/", protect, async (req, res) => {
  if (req.body.assignedTo && req.user.role !== "Admin") {
    return res.status(403).json("Only admin can assign tasks");
  }

  const task = await Task.create(req.body);

  await Project.findByIdAndUpdate(req.body.projectId, {
    $push: { tasks: task._id },
  });

  res.json(task);
});

router.patch("/:id", protect, async (req, res) => {
  const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(task);
});

export default router;
