import mongoose from 'mongoose';
const { Schema, model, Types } = mongoose;

const DiaryEntrySchema = new Schema({
  patient: { type: Types.ObjectId, ref: 'User', required: true, index: true },
  date: { type: Date, default: Date.now },
  symptoms: String,
  medications: [String],
  vitals: {
    bpSys: Number,
    bpDia: Number,
    heartRate: Number,
    glucose: Number,
    weight: Number
  }
}, { timestamps: true });

export default model('DiaryEntry', DiaryEntrySchema);
