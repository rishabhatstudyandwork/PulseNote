import mongoose from 'mongoose';
const { Schema, model } = mongoose;

const UserSchema = new Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, index: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['patient','doctor','admin'], default: 'patient' },
  avatarUrl: String,
  verified: { type: Boolean, default: true } // set true for starter; add email flow later
}, { timestamps: true });

export default model('User', UserSchema);
