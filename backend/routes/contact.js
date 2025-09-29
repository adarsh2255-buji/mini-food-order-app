const express = require('express');
const router = express.Router();

// Simple contact endpoint that logs messages server-side
router.post('/', async (req, res, next) => {
    try {
        const { name, email, message } = req.body || {};
        if (!name || !email || !message) return res.status(400).json({ error: 'Missing fields' });
        console.log('Contact message:', { name, email, message });
        res.json({ ok: true });
    } catch (e) { next(e); }
});

module.exports = router;


