import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import taskRoutes from "./routes/tasks.js";
import routineRoutes from "./routes/routines.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/taskflow";

mongoose.connect(MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB connection error:", err));

app.use("/api/tasks", taskRoutes);
app.use("/api/routines", routineRoutes);

app.get("/", (req, res) => res.json({ msg: "TaskFlow API is running" }));

app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
