const mongoose = require('mongoose');

const itineraryDaySchema = new mongoose.Schema({
    day: Number,
    date: String,
    places: [{ type: mongoose.Schema.Types.ObjectId, ref: 'TouristPlace' }],
    placeNames: [String],
    hotel: String,
    meals: {
        breakfast: String,
        lunch: String,
        dinner: String,
    },
    activities: [String],
    transport: String,
    estimatedCost: Number,
    notes: String,
});

const tripSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    title: { type: String, required: true },
    destination: { type: String, required: true },
    startDate: { type: Date },
    endDate: { type: Date },
    numberOfDays: { type: Number, required: true },
    budget: { type: Number },
    travelStyle: { type: String, enum: ['Relaxing', 'Adventure', 'Family', 'Romantic', 'Budget'] },
    interests: [String],
    numberOfTravellers: { type: Number, default: 1 },
    itinerary: [itineraryDaySchema],
    estimatedTotalCost: { type: Number },
    suggestedHotels: [String],
    suggestedRestaurants: [String],
    tips: [String],
    weatherInfo: String,
    aiGenerated: { type: Boolean, default: true },
    isSaved: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Trip', tripSchema);
