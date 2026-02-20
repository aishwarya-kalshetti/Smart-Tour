const mongoose = require('mongoose');

const hotelSchema = new mongoose.Schema({
    name: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String },
    address: { type: String },
    description: { type: String },
    images: [String],
    thumbnailImage: { type: String },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0 },
    pricePerNight: { type: Number, required: true },
    currency: { type: String, default: 'INR' },
    location: {
        type: { type: String, default: 'Point' },
        coordinates: [Number],
    },
    amenities: [String], // ["WiFi", "Pool", "Gym", "Restaurant", "Spa", "Parking", "AC"]
    starRating: { type: Number, min: 1, max: 5, default: 3 },
    checkInTime: { type: String, default: '12:00 PM' },
    checkOutTime: { type: String, default: '11:00 AM' },
    cancellationPolicy: { type: String, default: 'Free cancellation until 24 hours before check-in' },
    nearbyPlace: { type: mongoose.Schema.Types.ObjectId, ref: 'TouristPlace' },
    isAvailable: { type: Boolean, default: true },
    isFeatured: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now },
});

hotelSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Hotel', hotelSchema);
