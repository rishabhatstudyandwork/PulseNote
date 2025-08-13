import mongoose from 'mongoose';
const { Schema, model, Types } = mongoose;

const MessageSchema = new Schema({
  appointment: { type: Types.ObjectId, ref: 'Appointment', index: true },
  sender: { type: Types.ObjectId, ref: 'User' },
  body: String,
}, { timestamps: true });

export default model('Message', MessageSchema);
