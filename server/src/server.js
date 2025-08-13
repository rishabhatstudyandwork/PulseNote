import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import { createServer } from 'http';
import { Server as SocketIOServer } from 'socket.io';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { mkdirp } from 'mkdirp';

import { connectDB } from './config/db.js';
import authRoutes from './routes/auth.js';
import doctorRoutes from './routes/doctors.js';
import appointmentRoutes from './routes/appointments.js';
import diaryRoutes from './routes/diary.js';

import Appointment from './models/Appointment.js';
import Doctor from './models/Doctor.js';
import User from './models/User.js';
import Message from './models/Message.js';
import { generateVisitSummary } from './utils/pdf.js';

const app = express();
app.use(cors({ origin: process.env.WEB_ORIGIN?.split(',') || '*', credentials: true }));
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json({ limit: '5mb' }));
app.use(cookieParser());

app.get('/api/health', (_req, res) => res.json({ ok: true, service: 'pulsenote', time: new Date().toISOString() }));

app.use('/api/auth', authRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/diary', diaryRoutes);

// Serve static files from /server/src/files
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const filesDir = path.join(__dirname, 'files'); // server/src/files
mkdirp.sync(filesDir);
app.use('/files', express.static(filesDir));

// Generate visit summary PDF (doctor-only in a real app – simplified here)
app.post('/api/appointments/:id/summary', async (req, res) => {
  try {
    const appt = await Appointment.findById(req.params.id)
      .populate({ path: 'doctor', populate: { path: 'user' } })
      .populate('patient');
    if (!appt) return res.status(404).json({ message: 'Appointment not found' });

    const summariesDir = path.join(filesDir, 'summaries');
    mkdirp.sync(summariesDir);
    const filePath = path.join(summariesDir, `${appt._id}.pdf`);

    await generateVisitSummary({
      filePath,
      patient: appt.patient,
      doctor: appt.doctor,
      appointment: appt,
      notes: req.body?.notes || 'Follow up in 2 weeks. Rest & hydration.',
      meds: req.body?.meds || []
    });

    appt.summaryPdfUrl = `/files/summaries/${appt._id}.pdf`;
    await appt.save();

    res.json({ url: appt.summaryPdfUrl });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Could not generate summary' });
  }
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: 'Server error' });
});

const httpServer = createServer(app);
const io = new SocketIOServer(httpServer, {
  cors: { origin: process.env.WEB_ORIGIN?.split(',') || '*' }
});

io.on('connection', (socket) => {
  socket.on('join', (appointmentId) => {
    socket.join(appointmentId);
  });
  socket.on('message:new', async (payload) => {
    const { appointmentId, senderId, body } = payload;
    const saved = await Message.create({ appointment: appointmentId, sender: senderId, body });
    io.to(appointmentId).emit('message:new', saved);
  });
});

const PORT = process.env.PORT || 4000;
const start = async () => {
  await connectDB(process.env.MONGODB_URI);
  httpServer.listen(PORT, () => console.log(`🚀 API listening on :${PORT}`));
};
start();
