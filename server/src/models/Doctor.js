import mongoose from 'mongoose';
const { Schema, model, Types } = mongoose;

const SlotSchema = new Schema({
  start: Date,
  end: Date,
  capacity: { type: Number, default: 1 }
}, { _id: true });

const DoctorSchema = new Schema({
  user: { type: Types.ObjectId, ref: 'User', unique: true, required: true },
  specialties: [String],
  languages: [String],
  fee: Number,
  clinicAddress: String,
  telehealth: { type: Boolean, default: true },
  slots: [SlotSchema]
}, { timestamps: true });

export default model('Doctor', DoctorSchema);
