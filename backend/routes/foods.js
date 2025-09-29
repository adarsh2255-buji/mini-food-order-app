const express = require('express');
const Food = require('../models/Food');
const { requireAuth, requireAdmin } = require('../middleware/auth');

const router = express.Router();

// Public: list available foods
router.get('/', async (req, res, next) => {
    try {
        const foods = await Food.find({ isAvailable: true }).sort({ createdAt: -1 });
        res.json(foods);
    } catch (err) {
        next(err);
    }
});

// Admin: create food
router.post('/', requireAuth, requireAdmin, async (req, res, next) => {
    try {
        const created = await Food.create(req.body);
        res.status(201).json(created);
    } catch (err) { next(err); }
});

// Admin: update food
router.put('/:id', requireAuth, requireAdmin, async (req, res, next) => {
    try {
        const updated = await Food.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updated) return res.status(404).json({ error: 'Not found' });
        res.json(updated);
    } catch (err) { next(err); }
});

// Admin: delete food
router.delete('/:id', requireAuth, requireAdmin, async (req, res, next) => {
    try {
        const deleted = await Food.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ error: 'Not found' });
        res.json({ ok: true });
    } catch (err) { next(err); }
});

module.exports = router;


