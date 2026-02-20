const express = require('express');
const router = express.Router();
const TouristPlace = require('../models/TouristPlace');
const { protect } = require('../middleware/auth');

// GET /api/places - all with optional filters
router.get('/', async (req, res) => {
    try {
        const { city, category, search, trending, popular, featured, limit = 20, page = 1 } = req.query;
        const filter = {};
        if (city) filter.city = { $regex: city, $options: 'i' };
        if (category) filter.category = category;
        if (search) filter.$or = [
            { name: { $regex: search, $options: 'i' } },
            { city: { $regex: search, $options: 'i' } },
            { tags: { $in: [new RegExp(search, 'i')] } },
        ];
        if (trending === 'true') filter.isTrending = true;
        if (popular === 'true') filter.isPopular = true;
        if (featured === 'true') filter.isFeatured = true;

        const skip = (parseInt(page) - 1) * parseInt(limit);
        const total = await TouristPlace.countDocuments(filter);
        const places = await TouristPlace.find(filter)
            .populate('category', 'name icon color')
            .skip(skip)
            .limit(parseInt(limit))
            .sort({ rating: -1 });

        res.json({ success: true, total, page: parseInt(page), places });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// GET /api/places/nearby
router.get('/nearby', async (req, res) => {
    try {
        const { lat, lng, radius = 50000 } = req.query;
        if (!lat || !lng) return res.status(400).json({ success: false, message: 'Lat/lng required' });

        const places = await TouristPlace.find({
            location: {
                $near: {
                    $geometry: { type: 'Point', coordinates: [parseFloat(lng), parseFloat(lat)] },
                    $maxDistance: parseInt(radius),
                },
            },
        }).limit(20).populate('category', 'name icon color');

        res.json({ success: true, places });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// GET /api/places/:id
router.get('/:id', async (req, res) => {
    try {
        const place = await TouristPlace.findById(req.params.id)
            .populate('category', 'name icon color')
            .populate('nearbyPlaces', 'name city thumbnailImage rating');
        if (!place) return res.status(404).json({ success: false, message: 'Place not found' });
        res.json({ success: true, place });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// POST /api/places (admin)
router.post('/', protect, async (req, res) => {
    try {
        const place = await TouristPlace.create(req.body);
        res.status(201).json({ success: true, place });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// PUT /api/places/:id
router.put('/:id', protect, async (req, res) => {
    try {
        const place = await TouristPlace.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json({ success: true, place });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// DELETE /api/places/:id
router.delete('/:id', protect, async (req, res) => {
    try {
        await TouristPlace.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: 'Place deleted' });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
