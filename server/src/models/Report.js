import mongoose from "mongoose";

const reportSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  doctor: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // optional
  fileUrl: String,
  type: { type: String, enum: ["prescription", "report"], default: "report" },
  date: { type: Date, default: Date.now }
});

export default mongoose.model("Report", reportSchema);
