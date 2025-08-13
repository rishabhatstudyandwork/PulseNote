import express from "express";
import Vital from "../models/Vital.js";
import { authMiddleware, roleMiddleware } from "../middleware/auth.js";

const router = express.Router();

// Add a new vital entry
router.post("/", authMiddleware, roleMiddleware("patient"), async (req, res) => {
  try {
    const { bloodPressure, heartRate, bloodSugar } = req.body;
    const vital = new Vital({
      patient: req.user.id,
      bloodPressure,
      heartRate,
      bloodSugar
    });
    await vital.save();
    res.json({ message: "Vitals recorded", vital });
  } catch (err) {
    res.status(500).json({ error: "Failed to save vitals" });
  }
});

// Get vitals for logged-in patient
router.get("/", authMiddleware, roleMiddleware("patient"), async (req, res) => {
  try {
    const vitals = await Vital.find({ patient: req.user.id }).sort({ date: 1 });
    res.json(vitals);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch vitals" });
  }
});

export default router;
