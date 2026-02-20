const mongoose = require('mongoose');

const touristPlaceSchema = new mongoose.Schema({
    name: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    country: { type: String, default: 'India' },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
    description: { type: String },
    history: { type: String },
    highlights: [String],
    images: [String],
    thumbnailImage: { type: String },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0 },
    location: {
        type: { type: String, default: 'Point' },
        coordinates: [Number], // [longitude, latitude]
        address: String,
    },
    entryFee: {
        indian: { type: Number, default: 0 },
        foreigner: { type: Number, default: 0 },
    },
    openingHours: {
        open: String,
        close: String,
        days: String,
    },
    bestTimeToVisit: { type: String },
    duration: { type: String }, // Recommended visit duration
    facilities: {
        parking: { type: Boolean, default: false },
        washrooms: { type: Boolean, default: false },
        guides: { type: Boolean, default: false },
        wheelchair: { type: Boolean, default: false },
        foodStalls: { type: Boolean, default: false },
    },
    tags: [String], // ["Family Friendly", "Must Visit", "Top Rated"]
    isTrending: { type: Boolean, default: false },
    isPopular: { type: Boolean, default: false },
    isFeatured: { type: Boolean, default: false },
    nearbyPlaces: [{ type: mongoose.Schema.Types.ObjectId, ref: 'TouristPlace' }],
    createdAt: { type: Date, default: Date.now },
});

touristPlaceSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('TouristPlace', touristPlaceSchema);
