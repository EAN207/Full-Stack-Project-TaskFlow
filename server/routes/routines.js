import express from "express";
import Routine from "../models/Routine.js";
const router = express.Router();

router.get("/", async (req, res) => {
  const routines = await Routine.find().sort({ createdAt: -1 });
  res.json(routines);
});

router.post("/", async (req, res) => {
  const routine = await Routine.create(req.body);
  res.status(201).json(routine);
});

router.post("/:id/toggle", async (req, res) => {
  const { date } = req.body;
  const day = date ? (new Date(date)).toISOString().slice(0,10) : (new Date()).toISOString().slice(0,10);
  const routine = await Routine.findById(req.params.id);
  if (!routine) return res.status(404).json({ error: "Not found" });
  const current = routine.history.get(day) === true;
  routine.history.set(day, !current);
  await routine.save();
  res.json({ id: routine._id, day, completed: !current });
});

router.delete("/:id", async (req, res) => {
  await Routine.findByIdAndDelete(req.params.id);
  res.sendStatus(204);
});

export default router;
