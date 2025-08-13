import 'dotenv/config';
import { connectDB } from '../config/db.js';
import User from '../models/User.js';
import Doctor from '../models/Doctor.js';
import bcrypt from 'bcryptjs';

async function run(){
  await connectDB(process.env.MONGODB_URI);
  const passwordHash = await bcrypt.hash('doctor123',10);
  const user = await User.create({ name:'Dr. Asha Mehra', email:'asha@example.com', passwordHash, role:'doctor' });
  const doc = await Doctor.create({
    user: user._id,
    specialties: ['Dermatology'],
    languages: ['English','Hindi'],
    fee: 500,
    clinicAddress: 'Kharadi, Pune',
    telehealth: true,
    slots: [
      { start: new Date(Date.now()+86400000), end: new Date(Date.now()+86400000+1800000), capacity: 1 }
    ]
  });
  console.log('Seeded doctor:', doc._id.toString());
  process.exit(0);
}
run();
