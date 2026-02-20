const mongoose = require('mongoose');

const emergencySchema = new mongoose.Schema({
    name: { type: String, required: true },
    type: { type: String, enum: ['Hospital', 'Police', 'Fire', 'Helpline', 'Embassy', 'Tourist Help'], required: true },
    city: { type: String, required: true },
    address: { type: String },
    phone: [String],
    location: {
        type: { type: String, default: 'Point' },
        coordinates: [Number],
    },
    isAvailable24x7: { type: Boolean, default: true },
    createdAt: { type: Date, default: Date.now },
});

emergencySchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Emergency', emergencySchema);
