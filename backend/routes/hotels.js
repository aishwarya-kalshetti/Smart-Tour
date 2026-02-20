const express = require('express');
const router = express.Router();
const Hotel = require('../models/Hotel');
const Room = require('../models/Room');

// GET /api/hotels
router.get('/', async (req, res) => {
    try {
        const { city, minPrice, maxPrice, rating, limit = 20, page = 1 } = req.query;
        const filter = {};
        if (city) filter.city = { $regex: city, $options: 'i' };
        if (minPrice || maxPrice) {
            filter.pricePerNight = {};
            if (minPrice) filter.pricePerNight.$gte = parseInt(minPrice);
            if (maxPrice) filter.pricePerNight.$lte = parseInt(maxPrice);
        }
        if (rating) filter.rating = { $gte: parseFloat(rating) };

        const skip = (parseInt(page) - 1) * parseInt(limit);
        const total = await Hotel.countDocuments(filter);
        const hotels = await Hotel.find(filter).skip(skip).limit(parseInt(limit)).sort({ rating: -1 });
        res.json({ success: true, total, hotels });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// GET /api/hotels/:id
router.get('/:id', async (req, res) => {
    try {
        const hotel = await Hotel.findById(req.params.id).populate('nearbyPlace', 'name city');
        if (!hotel) return res.status(404).json({ success: false, message: 'Hotel not found' });
        const rooms = await Room.find({ hotel: hotel._id });
        res.json({ success: true, hotel, rooms });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// POST /api/hotels
router.post('/', async (req, res) => {
    try {
        const hotel = await Hotel.create(req.body);
        res.status(201).json({ success: true, hotel });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// PUT /api/hotels/:id
router.put('/:id', async (req, res) => {
    try {
        const hotel = await Hotel.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json({ success: true, hotel });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// DELETE /api/hotels/:id
router.delete('/:id', async (req, res) => {
    try {
        await Hotel.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: 'Hotel deleted' });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
