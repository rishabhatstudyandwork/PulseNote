import express from "express";
import Doctor from "../models/Doctor.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const list = await Doctor.find().limit(200).sort({ name: 1 });
  res.json(list);
});

// optional seed endpoint for quick dev
router.post("/seed", async (req, res) => {
  const sample = [
    { name: "Dr. A Kumar", specialty: "Cardiology" },
    { name: "Dr. S Sharma", specialty: "General Medicine" },
    { name: "Dr. L Rao", specialty: "Endocrinology" },
  ];
  await Doctor.deleteMany({});
  const docs = await Doctor.insertMany(sample);
  res.json(docs);
});

export default router;
