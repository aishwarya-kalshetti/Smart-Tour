const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, minlength: 6 },
    phone: { type: String },
    avatar: { type: String, default: '' },
    favourites: [{ type: mongoose.Schema.Types.ObjectId, ref: 'TouristPlace' }],
    savedTrips: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Trip' }],
    travelHistory: [{ type: mongoose.Schema.Types.ObjectId, ref: 'TouristPlace' }],
    preferences: {
        theme: { type: String, enum: ['light', 'dark'], default: 'light' },
        interests: [String],
        travelStyle: { type: String, enum: ['Relaxing', 'Adventure', 'Family', 'Romantic', 'Budget'], default: 'Relaxing' },
        budget: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Medium' },
    },
    notifications: { type: Boolean, default: true },
    createdAt: { type: Date, default: Date.now },
});

userSchema.pre('save', async function () {
    if (!this.isModified('password')) return;
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
