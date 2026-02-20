const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect } = require('../middleware/auth');

// GET /api/users/profile
router.get('/profile', protect, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).populate('favourites', 'name city thumbnailImage rating');
        res.json({ success: true, user });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// PUT /api/users/profile
router.put('/profile', protect, async (req, res) => {
    try {
        const { name, phone, avatar, preferences } = req.body;
        const user = await User.findByIdAndUpdate(req.user.id, { name, phone, avatar, preferences }, { new: true });
        res.json({ success: true, user });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// POST /api/users/favourites/:placeId
router.post('/favourites/:placeId', protect, async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        const placeId = req.params.placeId;
        const isFav = user.favourites.includes(placeId);
        if (isFav) {
            user.favourites = user.favourites.filter(id => id.toString() !== placeId);
        } else {
            user.favourites.push(placeId);
        }
        await user.save();
        res.json({ success: true, message: isFav ? 'Removed from favourites' : 'Added to favourites', isFavourite: !isFav, favourites: user.favourites });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// GET /api/users/favourites
router.get('/favourites', protect, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).populate('favourites');
        res.json({ success: true, favourites: user.favourites });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// GET /api/users - all users (admin)
router.get('/', protect, async (req, res) => {
    try {
        const users = await User.find().select('-password').sort({ createdAt: -1 });
        res.json({ success: true, users });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
