const express = require('express');
const router = express.Router();
const Emergency = require('../models/Emergency');

// GET /api/emergency?city=Jaipur
router.get('/', async (req, res) => {
    try {
        const { city, type } = req.query;
        const filter = {};
        if (city) filter.city = { $regex: city, $options: 'i' };
        if (type) filter.type = type;
        const emergency = await Emergency.find(filter).sort({ type: 1 });
        res.json({ success: true, emergency });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// POST /api/emergency
router.post('/', async (req, res) => {
    try {
        const em = await Emergency.create(req.body);
        res.status(201).json({ success: true, emergency: em });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
