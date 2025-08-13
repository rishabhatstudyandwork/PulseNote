import express from "express";
import Appointment from "../models/Appointment.js";
import { authMiddleware, roleMiddleware } from "../middleware/auth.js";

const router = express.Router();

// Get all appointments for the logged-in doctor
router.get("/appointments", authMiddleware, roleMiddleware("doctor"), async (req, res) => {
  try {
    const appointments = await Appointment.find({ doctor: req.user.id })
      .populate("patient", "name email")
      .sort({ date: 1 });

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch appointments" });
  }
});

export default router;
