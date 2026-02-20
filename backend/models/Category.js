const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    icon: { type: String }, // emoji or icon name
    image: { type: String },
    description: { type: String },
    color: { type: String, default: '#00C6AE' },
    count: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Category', categorySchema);
