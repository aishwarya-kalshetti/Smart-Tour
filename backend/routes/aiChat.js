const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const axios = require('axios');

const getChatResponse = async (message, history) => {
    // If no OpenAI key, use a smart rule-based chatbot
    const msg = message.toLowerCase();

    if (msg.includes('shimla') || msg.includes('manali')) {
        return `🏔️ **Shimla & Manali** are perfect Himalayan destinations!\n\n**Best time**: October-June for Manali, year-round for Shimla.\n\n**2-day Shimla plan under ₹5000:**\n- Day 1: Mall Road, Christ Church, Jakhu Temple\n- Day 2: Kufri, Chail, Indian Institute\n\n**Estimated cost**: ₹4,500 including budget stays.\n\nNeed more details? 😊`;
    }
    if (msg.includes('goa')) {
        return `🏖️ **Goa** – India's beach paradise!\n\n**Top attractions**: Calangute, Baga, Anjuna beaches, Fort Aguada, Dudhsagar Falls.\n\n**Vegetarian food**: Try Café Bhosle, Bhojan Thali, or Horseshoe restaurant.\n\n**Budget tip**: Visit during September-November (off-peak) for cheaper rates.\n\nShall I create a full Goa itinerary? 🌊`;
    }
    if (msg.includes('jaipur') || msg.includes('rajasthan')) {
        return `🏰 **Jaipur - The Pink City!**\n\n**Must-visit**: Amber Fort, Hawa Mahal, City Palace, Jantar Mantar.\n\n**Entry fees**: Amber Fort ₹100 (Indian), City Palace ₹200.\n\n**Best time**: October to March.\n\n**Local food**: Dal Baati Churma, Ghewar, Laal Maas.\n\nWant me to plan your Jaipur trip? 🎪`;
    }
    if (msg.includes('budget') || msg.includes('cheap') || msg.includes('₹')) {
        return `💰 **Budget Travel Tips for India:**\n\n1. Travel by train (Rajdhani/Shatabdi express)\n2. Stay in guesthouses or budget hotels (₹500-1500/night)\n3. Eat at dhabas for ₹50-150 per meal\n4. Travel in shoulder season (April-June, Sep-Nov)\n5. Book in advance for 20-30% savings\n\nWhich destination are you planning? I'll give you a specific budget breakdown! 📊`;
    }
    if (msg.includes('weather') || msg.includes('climate')) {
        return `🌤️ **Best Weather for Indian Destinations:**\n\n| Destination | Best Season | Avoid |\n|---|---|---|\n| Goa | Oct – Feb | Monsoon (Jun-Sep) |\n| Manali | Apr – Jun, Sep-Nov | Dec-Mar (heavy snow) |\n| Rajasthan | Oct – Mar | May-Jun (extreme heat) |\n| Kerala | Sep – Mar | Aug (heavy rain) |\n| Shimla | Apr – Jun | Jan-Feb (sub-zero) |\n\nWhich destination would you like specific weather info for? 🌈`;
    }
    if (msg.includes('food') || msg.includes('vegetarian') || msg.includes('restaurant')) {
        return `🍽️ **Food Recommendations:**\n\n**North India**: Dal Makhani, Butter Chicken, Naan, Chole Bhature\n**South India**: Idli-Dosa, Sambar, Vada, Biryani\n**Rajasthan**: Dal Baati Churma, Ghewar\n**Goa**: Fish Curry Rice, Bebinca, Prawn Masala\n\nFor **vegetarian options**, I recommend:\n- Jaipur: Laxmi Niwas Palace restaurant\n- Mumbai: Swati Snacks, Sardar Pav Bhaji\n- Goa: Sublyme, Horseshoe\n\nWhich city's food guide do you need? 🌿`;
    }
    if (msg.includes('adventure') || msg.includes('trek') || msg.includes('rafting')) {
        return `🎯 **Top Adventure Destinations in India:**\n\n🏔️ **Trekking**: Rohtang Pass, Kedarkantha, Valley of Flowers, Triund\n🌊 **Water Sports**: Goa, Andamans, Kovalam\n🏄 **Rafting**: Rishikesh (Ganges), Kullu (Beas), Zanskar\n🪂 **Paragliding**: Bir Billing (Himachal), Kamshet (Maharashtra)\n🧗 **Rock Climbing**: Hampi, Badami (Karnataka)\n\nTell me your preferred activity and I'll plan your adventure! ⛰️`;
    }
    if (msg.includes('emergency') || msg.includes('hospital') || msg.includes('police')) {
        return `🆘 **Emergency Contacts India:**\n\n🚔 **Police**: 100\n🚑 **Ambulance**: 108\n🚒 **Fire**: 101\n📞 **Tourist Helpline**: 1800-11-1363\n🏥 **EMRI (Emergency)**: 108\n\n**Tips:**\n- Save hotel concierge number\n- Carry photocopy of ID\n- Keep embassy contact if international\n\nStay safe on your travels! 🙏`;
    }
    if (msg.includes('hi') || msg.includes('hello') || msg.includes('hey')) {
        return `🌟 **Hello! Welcome to SmartTour AI Assistant!**\n\nI can help you with:\n- 🗺️ Trip planning & itineraries\n- 🏨 Hotel recommendations\n- 🍽️ Food & restaurant suggestions\n- 💰 Budget planning\n- 🌤️ Weather information\n- 🚖 Transport options\n- 🎯 Adventure activities\n- 🆘 Emergency contacts\n\nWhat would you like to explore today? ✈️`;
    }

    return `🤖 **SmartTour AI:**\n\nI can help you plan the perfect trip! Try asking me about:\n- "Best 3-day plan in Goa under ₹8000"\n- "Adventure activities in Manali"\n- "Vegetarian restaurants in Jaipur"\n- "Weather in Kerala in December"\n- "Budget tips for Rajasthan"\n\nWhat would you like to know? 🌍`;
};

// POST /api/ai-chat
router.post('/', protect, async (req, res) => {
    try {
        const { message, history = [] } = req.body;

        let reply;
        if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your_openai_api_key_here') {
            try {
                const messages = [
                    { role: 'system', content: 'You are SmartTour AI, an expert Indian travel assistant. Help users plan trips, find hotels, restaurants, transport, and give travel advice specific to India. Be concise, friendly, and always offer specific recommendations. Use emojis sparingly. Format with markdown.' },
                    ...history.slice(-6).map(h => ({ role: h.role, content: h.content })),
                    { role: 'user', content: message },
                ];

                const response = await axios.post('https://api.openai.com/v1/chat/completions', {
                    model: 'gpt-3.5-turbo',
                    messages,
                    max_tokens: 500,
                    temperature: 0.8,
                }, {
                    headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
                });

                reply = response.data.choices[0].message.content;
            } catch {
                reply = await getChatResponse(message, history);
            }
        } else {
            reply = await getChatResponse(message, history);
        }

        res.json({ success: true, reply });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
