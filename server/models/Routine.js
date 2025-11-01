import mongoose from "mongoose";

const routineSchema = new mongoose.Schema({
  name: { type: String, required: true },
  weekdayOnly: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  history: { type: Map, of: Boolean, default: {} }
});

export default mongoose.model("Routine", routineSchema);
