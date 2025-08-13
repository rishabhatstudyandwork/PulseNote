import mongoose from "mongoose";

const vitalSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  date: { type: Date, default: Date.now },
  bloodPressure: String,  // e.g., "120/80"
  heartRate: Number,      // bpm
  bloodSugar: Number,     // mg/dL
});

export default mongoose.model("Vital", vitalSchema);
