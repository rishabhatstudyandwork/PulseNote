import mongoose from "mongoose";
const doctorSchema = new mongoose.Schema({
  name: String,
  specialty: String,
  bio: String,
}, { timestamps: true });
export default mongoose.models.Doctor || mongoose.model("Doctor", doctorSchema);
