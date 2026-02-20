const mongoose = require('mongoose');

const transportSchema = new mongoose.Schema({
    city: { type: String, required: true },
    type: { type: String, enum: ['Cab', 'Bus', 'Metro', 'Auto', 'Local Taxi', 'Train'], required: true },
    name: { type: String },
    description: { type: String },
    baseFare: { type: Number },
    perKmRate: { type: Number },
    estimatedTime: { type: String },
    availability: { type: String, default: '24/7' },
    bookingLink: { type: String },
    contact: { type: String },
    routes: [String],
    isAvailable: { type: Boolean, default: true },
    icon: { type: String },
    createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Transport', transportSchema);
