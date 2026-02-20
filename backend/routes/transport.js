const express = require('express');
const router = express.Router();
const Transport = require('../models/Transport');

// GET /api/transport?city=Jaipur
router.get('/', async (req, res) => {
    try {
        const { city, type } = req.query;
        const filter = {};
        if (city) filter.city = { $regex: city, $options: 'i' };
        if (type) filter.type = type;

        const transport = await Transport.find(filter).sort({ type: 1 });
        res.json({ success: true, transport });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// POST /api/transport/estimate - estimate cab fare
router.post('/estimate', async (req, res) => {
    try {
        const { distance, type = 'Cab' } = req.body; // distance in km
        const transport = await Transport.findOne({ type });
        if (!transport) return res.json({ success: true, estimate: { baseFare: 50, perKm: 12, estimated: 50 + distance * 12 } });

        const estimated = transport.baseFare + distance * transport.perKmRate;
        res.json({ success: true, estimate: { baseFare: transport.baseFare, perKm: transport.perKmRate, estimated, duration: transport.estimatedTime } });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// POST /api/transport
router.post('/', async (req, res) => {
    try {
        const transport = await Transport.create(req.body);
        res.status(201).json({ success: true, transport });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
