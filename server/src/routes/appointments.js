import express from "express";
import Appointment from "../models/Appointment.js";
import Doctor from "../models/Doctor.js"; // optional, used for populated responses

const router = express.Router();

// GET /api/appointments  -> list all (or add query by patientEmail)
router.get("/", async (req, res) => {
  try {
    const filter = {};
    if (req.query.patientEmail) filter.patientEmail = req.query.patientEmail;
    const appointments = await Appointment.find(filter).sort({ date: 1 }).populate("doctorId", "name specialty");
    res.json(appointments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/appointments  -> create
router.post("/", async (req, res) => {
  try {
    const { patientName, patientEmail, doctorId, date, reason } = req.body;
    if (!patientName || !patientEmail || !doctorId || !date) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // optional: check doctor exists
    // const doc = await Doctor.findById(doctorId);
    // if (!doc) return res.status(404).json({ message: "Doctor not found" });

    const appt = new Appointment({
      patientName,
      patientEmail,
      doctorId,
      date,
      reason,
    });
    await appt.save();

    // optionally, emit via socket.io: server must have io instance wired
    if (req.app && req.app.get("io")) {
      req.app.get("io").emit("appointment:created", appt);
    }

    res.status(201).json(appt);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/appointments/:id  -> detail
router.get("/:id", async (req, res) => {
  try {
    const appt = await Appointment.findById(req.params.id).populate("doctorId", "name specialty");
    if (!appt) return res.status(404).json({ message: "Not found" });
    res.json(appt);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE /api/appointments/:id
router.delete("/:id", async (req, res) => {
  try {
    const appt = await Appointment.findByIdAndDelete(req.params.id);
    if (!appt) return res.status(404).json({ message: "Not found" });
    if (req.app && req.app.get("io")) req.app.get("io").emit("appointment:deleted", appt._id);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
