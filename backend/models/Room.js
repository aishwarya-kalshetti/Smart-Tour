const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
    hotel: { type: mongoose.Schema.Types.ObjectId, ref: 'Hotel', required: true },
    name: { type: String, required: true }, // "Deluxe Suite", "Standard Room"
    type: { type: String, enum: ['Standard', 'Deluxe', 'Suite', 'Presidential', 'Family'], default: 'Standard' },
    description: { type: String },
    images: [String],
    pricePerNight: { type: Number, required: true },
    maxGuests: { type: Number, default: 2 },
    bedType: { type: String, default: 'King' },
    amenities: [String],
    isAvailable: { type: Boolean, default: true },
    totalRooms: { type: Number, default: 10 },
    createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Room', roomSchema);
