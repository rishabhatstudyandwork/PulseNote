import express from "express";
import multer from "multer";
import Appointment from "../models/Appointment.js";
import { authMiddleware, roleMiddleware } from "../middleware/auth.js";
import path from "path";
import PDFDocument from "pdfkit";
import fs from "fs";

const router = express.Router();

// Multer storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

// Upload reports (Patient side)
router.post(
  "/upload-report/:id",
  authMiddleware,
  roleMiddleware("patient"),
  upload.single("report"),
  async (req, res) => {
    try {
      const appt = await Appointment.findById(req.params.id);
      if (!appt) return res.status(404).json({ error: "Appointment not found" });

      const filePath = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
      appt.reports.push(filePath);
      await appt.save();

      res.json({ message: "Report uploaded successfully", file: filePath });
    } catch (error) {
      res.status(500).json({ error: "Upload failed" });
    }
  }
);

// Update appointment status & notes (Doctor side)
router.put(
  "/update/:id",
  authMiddleware,
  roleMiddleware("doctor"),
  async (req, res) => {
    try {
      const { status, notes } = req.body;
      const appt = await Appointment.findById(req.params.id);
      
      if (!appt) {
        return res.status(404).json({ error: "Appointment not found" });
      }

      // Update only provided fields
      if (status) appt.status = status;
      if (notes) appt.notes = notes;
      
      await appt.save();

      res.json({ 
        message: "Appointment updated successfully", 
        appointment: appt 
      });
    } catch (error) {
      console.error("Update error:", error);
      res.status(500).json({ error: "Appointment update failed" });
    }
  }
);

// Generate PDF summary for appointment
router.get(
  "/summary/:id",
  authMiddleware,
  async (req, res) => {
    try {
      const appt = await Appointment.findById(req.params.id)
        .populate("patient", "name")
        .populate("doctor", "name");

      if (!appt) {
        return res.status(404).json({ error: "Appointment not found" });
      }

      // Create PDF document
      const doc = new PDFDocument();
      
      // Set up file path
      const fileName = `visit-summary-${appt._id}.pdf`;
      const filePath = path.join("uploads", fileName);
      const writeStream = fs.createWriteStream(filePath);
      doc.pipe(writeStream);

      // Build PDF content
      doc.fontSize(20).text("Visit Summary", { align: "center" });
      doc.moveDown();
      
      doc.fontSize(14).text(`Patient: ${appt.patient?.name || "N/A"}`);
      doc.text(`Doctor: ${appt.doctor?.name || "N/A"}`);
      doc.text(`Date: ${new Date(appt.slotStart).toLocaleString()}`);
      doc.text(`Status: ${appt.status || "N/A"}`);
      doc.moveDown();
      
      // Notes section
      doc.text("Notes:");
      doc.fontSize(12).text(appt.notes || "No notes provided");
      doc.moveDown();
      
      // Reports section
      if (appt.reports && appt.reports.length > 0) {
        doc.text("Reports:");
        appt.reports.forEach((report, index) => {
          doc.text(`${index + 1}. ${report}`);
        });
      } else {
        doc.text("Reports: None");
      }

      // Finalize PDF
      doc.end();

      // Handle PDF completion
      writeStream.on("finish", () => {
        // Update appointment with PDF URL
        appt.summaryPdfUrl = `/uploads/${fileName}`;
        appt.save();
        
        // Send download response
        res.download(filePath, fileName, (err) => {
          if (err) {
            console.error("Download failed:", err);
            res.status(500).json({ error: "PDF download failed" });
          }
        });
      });

    } catch (error) {
      console.error("PDF generation error:", error);
      res.status(500).json({ error: "PDF generation failed" });
    }
  }
);

export default router;