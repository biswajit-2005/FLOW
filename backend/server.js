import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";

import authRoutes from "./routes/auth-route.js";
import workspaceRoutes from "./routes/workspace-route.js";
import projectRoutes from "./routes/project-route.js";
import taskRoutes from "./routes/task-route.js";

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/workspaces", workspaceRoutes);
app.use("/projects", projectRoutes);
app.use("/tasks", taskRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));
