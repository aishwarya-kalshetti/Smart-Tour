const express = require('express');
const router = express.Router();
const Restaurant = require('../models/Restaurant');

// GET /api/restaurants
router.get('/', async (req, res) => {
    try {
        const { city, cuisine, isVegetarian, limit = 20, page = 1 } = req.query;
        const filter = {};
        if (city) filter.city = { $regex: city, $options: 'i' };
        if (cuisine) filter.cuisine = { $in: [new RegExp(cuisine, 'i')] };
        if (isVegetarian === 'true') filter.isVegetarian = true;

        const skip = (parseInt(page) - 1) * parseInt(limit);
        const total = await Restaurant.countDocuments(filter);
        const restaurants = await Restaurant.find(filter).skip(skip).limit(parseInt(limit)).sort({ rating: -1 });
        res.json({ success: true, total, restaurants });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// GET /api/restaurants/:id
router.get('/:id', async (req, res) => {
    try {
        const restaurant = await Restaurant.findById(req.params.id);
        if (!restaurant) return res.status(404).json({ success: false, message: 'Restaurant not found' });
        res.json({ success: true, restaurant });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// POST /api/restaurants
router.post('/', async (req, res) => {
    try {
        const restaurant = await Restaurant.create(req.body);
        res.status(201).json({ success: true, restaurant });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// PUT /api/restaurants/:id
router.put('/:id', async (req, res) => {
    try {
        const restaurant = await Restaurant.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json({ success: true, restaurant });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// DELETE /api/restaurants/:id
router.delete('/:id', async (req, res) => {
    try {
        await Restaurant.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: 'Restaurant deleted' });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
