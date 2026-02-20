const express = require('express');
const router = express.Router();
const TouristPlace = require('../models/TouristPlace');
const Hotel = require('../models/Hotel');
const Restaurant = require('../models/Restaurant');

// GET /api/search?q=Jaipur&type=all&category=...&minBudget=...&maxBudget=...&rating=...
router.get('/', async (req, res) => {
    try {
        const { q, type = 'all', category, minBudget, maxBudget, rating } = req.query;

        const results = {};

        if ((type === 'all' || type === 'place') && q) {
            const filter = {
                $or: [
                    { name: { $regex: q, $options: 'i' } },
                    { city: { $regex: q, $options: 'i' } },
                    { state: { $regex: q, $options: 'i' } },
                    { tags: { $in: [new RegExp(q, 'i')] } },
                    { description: { $regex: q, $options: 'i' } },
                ]
            };
            if (category) filter.category = category;
            if (rating) filter.rating = { $gte: parseFloat(rating) };
            results.places = await TouristPlace.find(filter).populate('category', 'name icon color').limit(15).sort({ rating: -1 });
        }

        if ((type === 'all' || type === 'hotel') && q) {
            const filter = {
                $or: [
                    { name: { $regex: q, $options: 'i' } },
                    { city: { $regex: q, $options: 'i' } },
                ]
            };
            if (minBudget || maxBudget) {
                filter.pricePerNight = {};
                if (minBudget) filter.pricePerNight.$gte = parseInt(minBudget);
                if (maxBudget) filter.pricePerNight.$lte = parseInt(maxBudget);
            }
            results.hotels = await Hotel.find(filter).limit(10).sort({ rating: -1 });
        }

        if ((type === 'all' || type === 'restaurant') && q) {
            const filter = {
                $or: [
                    { name: { $regex: q, $options: 'i' } },
                    { city: { $regex: q, $options: 'i' } },
                    { cuisine: { $in: [new RegExp(q, 'i')] } },
                ]
            };
            results.restaurants = await Restaurant.find(filter).limit(10).sort({ rating: -1 });
        }

        res.json({ success: true, results, query: q });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
