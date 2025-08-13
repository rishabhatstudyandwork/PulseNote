import express from 'express';
import DiaryEntry from '../models/DiaryEntry.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

// List user's diary entries
router.get('/', requireAuth, async (req, res) => {
  try {
    const items = await DiaryEntry.find({ patient: req.user.id }).sort({ date: -1 });
    res.json(items);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// Create new entry
router.post('/', requireAuth, async (req, res) => {
  try {
    const entry = await DiaryEntry.create({ patient: req.user.id, ...req.body });
    res.json(entry);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// Update entry
router.patch('/:id', requireAuth, async (req, res) => {
  try {
    const entry = await DiaryEntry.findOneAndUpdate(
      { _id: req.params.id, patient: req.user.id },
      req.body,
      { new: true }
    );
    if (!entry) return res.status(404).json({ message: 'Not found' });
    res.json(entry);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// Delete entry
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const r = await DiaryEntry.deleteOne({ _id: req.params.id, patient: req.user.id });
    res.json({ deleted: r.deletedCount });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

export default router;
