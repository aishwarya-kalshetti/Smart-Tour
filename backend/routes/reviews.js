const express = require('express');
const router = express.Router();
const Review = require('../models/Review');
const TouristPlace = require('../models/TouristPlace');
const Hotel = require('../models/Hotel');
const { protect } = require('../middleware/auth');

// GET /api/reviews?targetId=...&targetType=...
router.get('/', async (req, res) => {
    try {
        const { targetId, targetType } = req.query;
        const filter = {};
        if (targetId) filter.targetId = targetId;
        if (targetType) filter.targetType = targetType;
        const reviews = await Review.find(filter).populate('user', 'name avatar').sort({ createdAt: -1 });
        res.json({ success: true, reviews });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// POST /api/reviews
router.post('/', protect, async (req, res) => {
    try {
        const { targetId, targetType, rating, title, comment, visitDate } = req.body;
        const review = await Review.create({ user: req.user.id, targetId, targetType, rating, title, comment, visitDate });

        // Update target average rating
        const allReviews = await Review.find({ targetId, targetType });
        const avgRating = allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;

        if (targetType === 'TouristPlace') {
            await TouristPlace.findByIdAndUpdate(targetId, { rating: avgRating.toFixed(1), reviewCount: allReviews.length });
        } else if (targetType === 'Hotel') {
            await Hotel.findByIdAndUpdate(targetId, { rating: avgRating.toFixed(1), reviewCount: allReviews.length });
        }

        const populated = await Review.findById(review._id).populate('user', 'name avatar');
        res.status(201).json({ success: true, review: populated });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
