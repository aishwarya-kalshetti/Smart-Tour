# SmartTour – AI Powered Tourist Guide App

SmartTour is a comprehensive travel companion platform consisting of a cross-platform mobile application, a robust backend API, and a powerful admin dashboard. It leverages AI to provide personalized trip itineraries and transit assistance.

## 🚀 Key Features

- **Personalized AI Trip Planner**: Generate multi-day itineraries based on budget, interests, and travel style.
- **AI Chatbot**: Real-time travel assistant for queries and recommendations.
- **Smart Explore**: Categories, trending spots, and detailed destination information with live weather.
- **Hotel & Restaurant Discovery**: Integrated booking flow and curated local dining options.
- **Admin Dashboard**: Centralized management for places, hotels, users, and bookings.
- **Switchable Themes**: Full support for Dark and Light modes.

---

## 🛠️ Technology Stack

### Mobile App
- **Framework**: React Native (Expo)
- **State Management**: Zustand
- **Navigation**: React Navigation
- **Styling**: Theme-aware custom Design System

### Backend
- **Framework**: Node.js (Express)
- **Database**: MongoDB (Mongoose)
- **Authentication**: JWT + Bcryptjs
- **AI Integration**: OpenAI API (with intelligent mock fallbacks)
- **External APIs**: OpenWeatherMap

### Admin Panel
- **Framework**: React (Vite)
- **Styling**: Vanilla CSS with Design Tokens
- **Charts**: Recharts

---

## 📁 Project Structure

```text
Smart Tour/
├── backend/          # Express API & MongoDB Models
├── mobile/           # React Native App (Expo)
└── admin/            # React Admin Dashboard
```

---

## ⚙️ Setup Instructions

### 1. Prerequisites
- Node.js (v18+)
- MongoDB (Local or Atlas)
- Expo Go app on your phone (for mobile testing)

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env # Update with your MongoDB URI and API Keys
npm run seed        # Seed initial Indian destination data
npm run dev         # Starts on http://localhost:5000
```

### 3. Mobile App Setup
```bash
cd mobile
npm install
# Update src/services/api.js with your laptop's local IP address
npx expo start
```

### 4. Admin Panel Setup
```bash
cd admin
npm install
npm run dev         # Starts on http://localhost:5173
```

---

## 🔑 Environment Variables (.env)

| Variable | Description |
|----------|-------------|
| `MONGODB_URI` | Your MongoDB connection string |
| `JWT_SECRET` | Secret key for token signing |
| `OPENAI_API_KEY` | OpenAI Key for dynamic AI features (Optional) |
| `OPENWEATHER_API_KEY` | OpenWeatherMap Key for live weather (Optional) |

---

## 👨‍💻 Development Notes
- The app uses **Smart Fallbacks**: If OpenAI or Weather keys are not provided, it serves high-quality mock data to ensure a smooth dev experience.
- **Network Tip**: For mobile testing, ensure your phone and computer are on the same WiFi network and use your computer's IP in the mobile API settings.

## 📄 License
MIT License
