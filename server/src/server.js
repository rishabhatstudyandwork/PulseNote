import dotenv from "dotenv";
dotenv.config();

import express from "express";
import http from "http";
import { Server as IOServer } from "socket.io";
import cors from "cors";
import mongoose from "mongoose";

import appointmentsRouter from "./routes/appointments.js";
import doctorsRouter from "./routes/doctors.js";
// ... other routers

// Verify environment variables BEFORE connecting
console.log("Checking environment variables...");
console.log({
  MONGO_URI: process.env.MONGO_URI ? "defined" : "undefined",
  MONGODB_URI: process.env.MONGODB_URI ? "defined" : "undefined",
  PORT: process.env.PORT,
  WEB_ORIGIN: process.env.WEB_ORIGIN
});

// Exit if MongoDB URI is missing
if (!process.env.MONGODB_URI && !process.env.MONGO_URI) {
  console.error("❌ FATAL ERROR: MongoDB URI not defined");
  console.error("Please set MONGODB_URI in your .env file");
  process.exit(1);
}

const app = express();
app.use(cors({ 
  origin: process.env.WEB_ORIGIN || "http://localhost:5173", 
  credentials: true 
}));
app.use(express.json());

// mount routes
app.use("/api/appointments", appointmentsRouter);
app.use("/api/doctors", doctorsRouter);

const httpServer = http.createServer(app);
const io = new IOServer(httpServer, { 
  cors: { 
    origin: process.env.WEB_ORIGIN || "http://localhost:5173", 
    credentials: true 
  } 
});

app.set("io", io);

io.on("connection", (socket) => {
  console.log("socket connected", socket.id);
  socket.on("disconnect", () => console.log("socket disconnect", socket.id));
});

// Use the correct environment variable name: MONGODB_URI
const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI;

mongoose.connect(mongoUri, { 
  useNewUrlParser: true, 
  useUnifiedTopology: true 
})
.then(() => {
  console.log("✅ MongoDB connected");
  const PORT = process.env.PORT || 4000;
  httpServer.listen(PORT, () => console.log(`🚀 API listening on :${PORT}`));
})
.catch((err) => {
  console.error("Mongo connect failed", err);
  process.exit(1);
});