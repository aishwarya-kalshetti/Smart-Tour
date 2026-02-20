const express = require('express');
const router = express.Router();
const Trip = require('../models/Trip');
const { protect } = require('../middleware/auth');
const axios = require('axios');

const generateMockTripPlan = (destination, days, budget, travelStyle, interests) => {
    const itinerary = [];
    const popularSpots = {
        "Jaipur": ["Amber Fort", "City Palace", "Hawa Mahal", "Jantar Mantar", "Nahargarh Fort"],
        "Goa": ["Calangute Beach", "Baga Beach", "Dudhsagar Falls", "Fort Aguada", "Anjuna Flea Market"],
        "Manali": ["Rohtang Pass", "Solang Valley", "Hadimba Temple", "Mall Road", "Beas River"],
        "Shimla": ["Mall Road", "Christ Church", "Jakhu Temple", "Kufri", "Indian Institute of Advanced Study"],
        "Kerala": ["Alleppey Backwaters", "Munnar Tea Gardens", "Periyar Wildlife Sanctuary", "Varkala Beach", "Fort Kochi"],
        "Agra": ["Taj Mahal", "Agra Fort", "Fatehpur Sikri", "Mehtab Bagh", "Itmad-ud-Daulah"],
        "Mumbai": ["Gateway of India", "Marine Drive", "Elephanta Caves", "Juhu Beach", "Bandra Bandstand"],
        "Delhi": ["Red Fort", "Qutub Minar", "India Gate", "Lotus Temple", "Humayun's Tomb"],
    };
    const defaultSpots = ["Main Attraction 1", "Local Market", "Historical Site", "Scenic Viewpoint", "Cultural Center"];
    const spots = popularSpots[destination] || defaultSpots;

    for (let i = 1; i <= parseInt(days); i++) {
        itinerary.push({
            day: i,
            date: `Day ${i}`,
            placeNames: spots.slice((i - 1) % spots.length, ((i - 1) % spots.length) + 2),
            hotel: `Hotel ${travelStyle === 'Budget' ? 'Economy' : 'Grand'} ${destination}`,
            meals: {
                breakfast: `Hotel breakfast at your stay`,
                lunch: `Local ${destination} cuisine – Dal Baati / Thali`,
                dinner: `Fine dining at ${destination} restaurant`,
            },
            activities: travelStyle === 'Adventure'
                ? ['Trekking', 'Rock Climbing', 'River Rafting']
                : travelStyle === 'Relaxing'
                    ? ['Spa', 'Nature Walk', 'Sunset viewing']
                    : ['Sightseeing', 'Shopping', 'Photography'],
            transport: 'Local cab',
            estimatedCost: travelStyle === 'Budget' ? 800 : travelStyle === 'Relaxing' ? 2500 : 1500,
            notes: `Explore the beauty of ${destination} on Day ${i}`,
        });
    }

    return {
        itinerary,
        estimatedTotalCost: itinerary.reduce((sum, d) => sum + d.estimatedCost, 0),
        suggestedHotels: [`Hotel Maharaja ${destination}`, `The ${destination} Grand`, `Budget Inn ${destination}`],
        suggestedRestaurants: [`${destination} Kitchen`, `Royal Dhaba`, `The Local Spice`],
        tips: [
            `Best time to visit ${destination} is between October and March.`,
            `Carry sufficient cash as some local markets may not accept cards.`,
            `Book accommodations in advance during peak season.`,
            `Try the local street food – it's a highlight of the trip!`,
        ],
        weatherInfo: `Pleasant weather expected during your stay in ${destination}.`,
    };
};

// POST /api/trips/generate
router.post('/generate', protect, async (req, res) => {
    try {
        const { destination, numberOfDays, budget, travelStyle, interests, numberOfTravellers, startDate } = req.body;

        let tripData;

        // Try OpenAI if key is available
        if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your_openai_api_key_here') {
            try {
                const prompt = `Create a detailed ${numberOfDays}-day trip itinerary to ${destination}, India for ${numberOfTravellers} traveller(s).
Budget: ₹${budget}
Travel style: ${travelStyle}
Interests: ${interests?.join(', ') || 'sightseeing'}

Return a JSON object with: itinerary (array of days with day, placeNames[], hotel, meals{breakfast,lunch,dinner}, activities[], transport, estimatedCost, notes), estimatedTotalCost, suggestedHotels[], suggestedRestaurants[], tips[], weatherInfo.`;

                const response = await axios.post('https://api.openai.com/v1/chat/completions', {
                    model: 'gpt-3.5-turbo',
                    messages: [
                        { role: 'system', content: 'You are an expert travel planner for India. Always respond with valid JSON only.' },
                        { role: 'user', content: prompt },
                    ],
                    max_tokens: 2000,
                    temperature: 0.7,
                }, {
                    headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, 'Content-Type': 'application/json' },
                });

                const content = response.data.choices[0].message.content;
                tripData = JSON.parse(content);
            } catch (aiErr) {
                console.log('OpenAI failed, using mock:', aiErr.message);
                tripData = generateMockTripPlan(destination, numberOfDays, budget, travelStyle, interests);
            }
        } else {
            tripData = generateMockTripPlan(destination, numberOfDays, budget, travelStyle, interests);
        }

        const trip = await Trip.create({
            user: req.user.id,
            title: `${numberOfDays}-Day ${travelStyle || ''} Trip to ${destination}`,
            destination,
            numberOfDays,
            budget,
            travelStyle,
            interests,
            numberOfTravellers,
            startDate,
            ...tripData,
            aiGenerated: true,
        });

        res.status(201).json({ success: true, trip });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// GET /api/trips/my
router.get('/my', protect, async (req, res) => {
    try {
        const trips = await Trip.find({ user: req.user.id }).sort({ createdAt: -1 });
        res.json({ success: true, trips });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// GET /api/trips/:id
router.get('/:id', protect, async (req, res) => {
    try {
        const trip = await Trip.findById(req.params.id);
        if (!trip) return res.status(404).json({ success: false, message: 'Trip not found' });
        res.json({ success: true, trip });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// DELETE /api/trips/:id
router.delete('/:id', protect, async (req, res) => {
    try {
        await Trip.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: 'Trip deleted' });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
