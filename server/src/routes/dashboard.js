import express from "express";
import Doctor from "../models/Doctor.js";
import Appointment from "../models/Appointment.js";
import Report from "../models/Report.js";

const router = express.Router();

router.get("/stats", async (req, res) => {
  try {
    const doctors = await Doctor.countDocuments();
    const appointments = await Appointment.countDocuments();
    const reports = await Report.countDocuments();

    res.json({ doctors, appointments, reports });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
});

export default router;
