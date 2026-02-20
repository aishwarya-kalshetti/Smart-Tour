const express = require('express');
const router = express.Router();
const axios = require('axios');

// GET /api/weather?city=Jaipur
router.get('/', async (req, res) => {
    try {
        const { city } = req.query;
        if (!city) return res.status(400).json({ success: false, message: 'City required' });

        if (process.env.OPENWEATHER_API_KEY && process.env.OPENWEATHER_API_KEY !== 'your_openweather_api_key_here') {
            try {
                const url = `https://api.openweathermap.org/data/2.5/weather?q=${city},IN&appid=${process.env.OPENWEATHER_API_KEY}&units=metric`;
                const response = await axios.get(url);
                const data = response.data;
                return res.json({
                    success: true,
                    weather: {
                        city: data.name,
                        temperature: Math.round(data.main.temp),
                        feelsLike: Math.round(data.main.feels_like),
                        description: data.weather[0].description,
                        icon: `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`,
                        humidity: data.main.humidity,
                        windSpeed: data.wind.speed,
                        visibility: data.visibility / 1000,
                    },
                });
            } catch (apiErr) {
                // API key not yet active or invalid — fall through to mock
                console.warn(`⚠️  Weather API error (${apiErr.response?.status}): falling back to mock data`);
            }
        }

        // Mock weather data (used when no key or key not yet active)
        const mockData = {
            'Jaipur': { temperature: 28, description: 'Clear sky', humidity: 42, windSpeed: 8 },
            'Goa': { temperature: 32, description: 'Partly cloudy', humidity: 78, windSpeed: 12 },
            'Manali': { temperature: 8, description: 'Light snowfall', humidity: 65, windSpeed: 15 },
            'Shimla': { temperature: 12, description: 'Foggy', humidity: 70, windSpeed: 10 },
            'Mumbai': { temperature: 30, description: 'Humid and sunny', humidity: 82, windSpeed: 18 },
            'Delhi': { temperature: 25, description: 'Hazy sunshine', humidity: 55, windSpeed: 6 },
            'Kerala': { temperature: 29, description: 'Partly cloudy', humidity: 80, windSpeed: 14 },
            'Agra': { temperature: 27, description: 'Sunny', humidity: 48, windSpeed: 9 },
            'Amritsar': { temperature: 22, description: 'Clear sky', humidity: 50, windSpeed: 7 },
            'Jaisalmer': { temperature: 35, description: 'Hot and dry', humidity: 20, windSpeed: 11 },
        };
        const data = mockData[city] || { temperature: 25, description: 'Partly cloudy', humidity: 60, windSpeed: 10 };
        res.json({
            success: true,
            isMock: true,
            weather: { city, ...data, feelsLike: data.temperature - 2, visibility: 10, icon: null },
        });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Weather data unavailable', error: err.message });
    }
});

module.exports = router;
