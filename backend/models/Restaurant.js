const mongoose = require('mongoose');

const restaurantSchema = new mongoose.Schema({
    name: { type: String, required: true },
    city: { type: String, required: true },
    cuisine: [String],
    description: { type: String },
    images: [String],
    thumbnailImage: { type: String },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0 },
    priceForTwo: { type: Number },
    currency: { type: String, default: 'INR' },
    location: {
        type: { type: String, default: 'Point' },
        coordinates: [Number],
        address: String,
    },
    openingHours: { open: String, close: String },
    isVegetarian: { type: Boolean, default: false },
    mustTryDishes: [String],
    tags: [String],
    nearbyPlace: { type: mongoose.Schema.Types.ObjectId, ref: 'TouristPlace' },
    createdAt: { type: Date, default: Date.now },
});

restaurantSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Restaurant', restaurantSchema);
