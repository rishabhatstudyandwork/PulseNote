import express from "express";
import upload from "../middleware/upload.js";
import Report from "../models/Report.js";
import { authMiddleware, roleMiddleware } from "../middleware/auth.js";

const router = express.Router();

// Upload prescription or report
router.post(
  "/upload",
  authMiddleware,
  upload.single("file"),
  async (req, res) => {
    try {
      const { type } = req.body;
      const fileUrl = `/uploads/${req.file.filename}`;
      const report = new Report({
        patient: req.user.role === "patient" ? req.user.id : req.body.patientId,
        doctor: req.user.role === "doctor" ? req.user.id : null,
        fileUrl,
        type
      });
      await report.save();
      res.json({ message: "File uploaded successfully", report });
    } catch (err) {
      res.status(500).json({ error: "Failed to upload" });
    }
  }
);

// Get all reports for patient
router.get("/", authMiddleware, async (req, res) => {
  try {
    const filter =
      req.user.role === "patient"
        ? { patient: req.user.id }
        : req.user.role === "doctor"
        ? { doctor: req.user.id }
        : {};
    const reports = await Report.find(filter).populate("patient doctor", "name email");
    res.json(reports);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch reports" });
  }
});

export default router;
