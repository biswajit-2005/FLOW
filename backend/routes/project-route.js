import express from "express";
import Project from "../models/project.js";
import Workspace from "../models/workspace.js";
import { protect } from "../middleware/auth-middleware.js";
import { isAdmin } from "../middleware/role-middleware.js";
const router = express.Router();

router.post("/", protect, isAdmin, async (req, res) => {
  const project = await Project.create({
    ...req.body,
    workspaceId: req.user.workspaceId,
  });

  await Workspace.findByIdAndUpdate(req.user.workspaceId, {
    $push: { projects: project._id },
  });

  res.json(project);
});
router.delete("/:id", protect, isAdmin, async (req, res) => {
  await Project.findByIdAndDelete(req.params.id);
  res.json("Project deleted");
});

export default router;
