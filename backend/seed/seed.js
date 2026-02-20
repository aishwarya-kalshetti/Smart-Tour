require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');

const Category = require('../models/Category');
const TouristPlace = require('../models/TouristPlace');
const Hotel = require('../models/Hotel');
const Room = require('../models/Room');
const Restaurant = require('../models/Restaurant');
const Transport = require('../models/Transport');
const Emergency = require('../models/Emergency');

const seed = async () => {
    await connectDB();

    // Clear all data
    await Promise.all([
        Category.deleteMany(), TouristPlace.deleteMany(), Hotel.deleteMany(),
        Room.deleteMany(), Restaurant.deleteMany(), Transport.deleteMany(), Emergency.deleteMany(),
    ]);
    console.log('🗑️  Cleared old data');

    // Categories
    const categories = await Category.insertMany([
        { name: 'Beach', icon: '🏖️', color: '#00B4D8', description: 'Sun, sand and sea' },
        { name: 'Adventure', icon: '🏔️', color: '#F77F00', description: 'Thrill and excitement' },
        { name: 'Heritage', icon: '🏛️', color: '#9C4A1A', description: 'Historical monuments and culture' },
        { name: 'Nature', icon: '🌿', color: '#2D6A4F', description: 'Wildlife and natural scenery' },
        { name: 'Spiritual', icon: '🕌', color: '#7B2D8B', description: 'Temples and sacred places' },
        { name: 'Hill Station', icon: '⛰️', color: '#4CC9F0', description: 'Mountains and scenic valleys' },
        { name: 'Desert', icon: '🏜️', color: '#E9C46A', description: 'Sand dunes and arid landscapes' },
        { name: 'City', icon: '🏙️', color: '#560BAD', description: 'Urban exploration' },
    ]);
    console.log('✅ Categories seeded');

    const cat = {};
    categories.forEach(c => { cat[c.name] = c._id; });

    // Tourist Places
    const places = await TouristPlace.insertMany([
        {
            name: 'Amber Fort', city: 'Jaipur', state: 'Rajasthan',
            category: cat['Heritage'],
            description: 'A majestic fort made of red sandstone and marble, showcasing Rajput architecture at its finest.',
            history: 'Built by Raja Man Singh I in 1592, Amber Fort served as the principal capital of the Kachwaha Rajput clan for several centuries.',
            highlights: ['Sheesh Mahal (Mirror Palace)', 'Diwan-i-Aam', 'Elephant rides', 'Light & Sound show'],
            images: [
                'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800',
                'https://images.unsplash.com/photo-1509233725247-49e657c54213?w=800',
            ],
            thumbnailImage: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=400',
            rating: 4.7, reviewCount: 2341,
            location: { type: 'Point', coordinates: [75.8513, 26.9855], address: 'Amer, Jaipur, Rajasthan 302001' },
            entryFee: { indian: 100, foreigner: 500 },
            openingHours: { open: '8:00 AM', close: '5:30 PM', days: 'All days' },
            bestTimeToVisit: 'October to March',
            duration: '2-3 hours',
            facilities: { parking: true, washrooms: true, guides: true, wheelchair: false, foodStalls: true },
            tags: ['Must Visit', 'UNESCO', 'Top Rated', 'Heritage'],
            isTrending: true, isPopular: true, isFeatured: true,
        },
        {
            name: 'Hawa Mahal', city: 'Jaipur', state: 'Rajasthan',
            category: cat['Heritage'],
            description: 'The Palace of Winds, a five-story honeycomb-like structure with 953 small windows.',
            highlights: ['953 Jharokhas', 'Latticed screen balconies', 'Museum inside', 'Panoramic city view'],
            images: [
                'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800',
                'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
            ],
            thumbnailImage: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=400',
            rating: 4.5, reviewCount: 1876,
            location: { type: 'Point', coordinates: [75.8267, 26.9239], address: 'Hawa Mahal Rd, Jaipur 302002' },
            entryFee: { indian: 50, foreigner: 200 },
            openingHours: { open: '9:00 AM', close: '5:00 PM', days: 'All days' },
            bestTimeToVisit: 'October to March',
            duration: '1-2 hours',
            facilities: { parking: false, washrooms: true, guides: true, wheelchair: false, foodStalls: false },
            tags: ['Pink City', 'Photography', 'Heritage', 'Family Friendly'],
            isTrending: true, isPopular: true, isFeatured: false,
        },
        {
            name: 'Calangute Beach', city: 'Goa', state: 'Goa',
            category: cat['Beach'],
            description: 'Goa\'s most popular beach, known for its golden sands, water sports, and vibrant nightlife.',
            highlights: ['Water sports hub', 'Beach shacks', 'Flea markets nearby', 'Sunset views'],
            images: [
                'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800',
                'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800',
            ],
            thumbnailImage: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400',
            rating: 4.4, reviewCount: 3210,
            location: { type: 'Point', coordinates: [73.7532, 15.5440], address: 'Calangute, North Goa 403516' },
            entryFee: { indian: 0, foreigner: 0 },
            openingHours: { open: '6:00 AM', close: '10:00 PM', days: 'All days' },
            bestTimeToVisit: 'November to February',
            duration: '3-5 hours',
            facilities: { parking: true, washrooms: true, guides: false, wheelchair: false, foodStalls: true },
            tags: ['Beach', 'Water Sports', 'Nightlife', 'Family Friendly'],
            isTrending: true, isPopular: true, isFeatured: true,
        },
        {
            name: 'Taj Mahal', city: 'Agra', state: 'Uttar Pradesh',
            category: cat['Heritage'],
            description: 'The world-famous mausoleum, a symbol of eternal love built by Emperor Shah Jahan for his wife Mumtaz Mahal.',
            highlights: ['Ivory-white marble', 'Yamuna River backdrop', 'Stunning at sunrise', 'UNESCO World Heritage'],
            images: [
                'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800',
                'https://images.unsplash.com/photo-1585135497273-1a86b09fe70e?w=800',
            ],
            thumbnailImage: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=400',
            rating: 4.9, reviewCount: 12450,
            location: { type: 'Point', coordinates: [78.0421, 27.1751], address: 'Dharmapuri, Agra, UP 282001' },
            entryFee: { indian: 50, foreigner: 1100 },
            openingHours: { open: '6:00 AM', close: '6:30 PM', days: 'Except Friday' },
            bestTimeToVisit: 'October to March (Full Moon for special access)',
            duration: '2-3 hours',
            facilities: { parking: true, washrooms: true, guides: true, wheelchair: true, foodStalls: true },
            tags: ['Must Visit', 'UNESCO', 'Wonder of the World', 'Romantic'],
            isTrending: true, isPopular: true, isFeatured: true,
        },
        {
            name: 'Rohtang Pass', city: 'Manali', state: 'Himachal Pradesh',
            category: cat['Adventure'],
            description: 'A high mountain pass in the Himalayas at 3978m, offering breathtaking views and adventure activities.',
            highlights: ['Snow activities all year', 'Panoramic Himalayan views', 'Skiing in winter', 'Biking routes'],
            images: [
                'https://images.unsplash.com/photo-1573408301185-9519f94815b6?w=800',
                'https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=800',
            ],
            thumbnailImage: 'https://images.unsplash.com/photo-1573408301185-9519f94815b6?w=400',
            rating: 4.6, reviewCount: 1543,
            location: { type: 'Point', coordinates: [77.2503, 32.3713], address: 'Rohtang Pass, Manali, HP 175131' },
            entryFee: { indian: 0, foreigner: 0 },
            openingHours: { open: '9:00 AM', close: '4:00 PM', days: 'Summer only (May-Nov)' },
            bestTimeToVisit: 'May to June, October to November',
            duration: 'Full day trip',
            facilities: { parking: true, washrooms: false, guides: true, wheelchair: false, foodStalls: true },
            tags: ['Adventure', 'Snow', 'Himalayan', 'Scenic'],
            isTrending: true, isPopular: true, isFeatured: false,
        },
        {
            name: 'Alleppey Backwaters', city: 'Alleppey', state: 'Kerala',
            category: cat['Nature'],
            description: 'Known as the Venice of the East, Alleppey is famous for its houseboat cruises and serene backwaters.',
            highlights: ['Houseboat cruises', 'Bird watching', 'Coconut palm scenery', 'Local village life'],
            images: [
                'https://images.unsplash.com/photo-1541417904950-b855846fe074?w=800',
                'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800',
            ],
            thumbnailImage: 'https://images.unsplash.com/photo-1541417904950-b855846fe074?w=400',
            rating: 4.8, reviewCount: 2189,
            location: { type: 'Point', coordinates: [76.3388, 9.4981], address: 'Alleppey, Kerala 688001' },
            entryFee: { indian: 0, foreigner: 0 },
            openingHours: { open: '6:00 AM', close: '8:00 PM', days: 'All days' },
            bestTimeToVisit: 'October to March',
            duration: '1-2 days',
            facilities: { parking: true, washrooms: true, guides: true, wheelchair: false, foodStalls: true },
            tags: ['Backwaters', 'Houseboat', 'Romantic', 'Nature'],
            isTrending: true, isPopular: true, isFeatured: true,
        },
        {
            name: 'Golden Temple', city: 'Amritsar', state: 'Punjab',
            category: cat['Spiritual'],
            description: 'The holiest shrine of Sikhism, surrounded by the sacred Amrit Sarovar (Pool of Nectar).',
            highlights: ['Golden architecture', 'Langar (community meal)', 'Spiritual atmosphere', 'Night illumination'],
            images: [
                'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=800',
                'https://images.unsplash.com/photo-1574165813682-24a9d7f1289a?w=800',
            ],
            thumbnailImage: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=400',
            rating: 4.9, reviewCount: 8763,
            location: { type: 'Point', coordinates: [74.8765, 31.6200], address: 'Golden Temple Rd, Amritsar 143006' },
            entryFee: { indian: 0, foreigner: 0 },
            openingHours: { open: '4:00 AM', close: '11:00 PM', days: 'All days' },
            bestTimeToVisit: 'October to March',
            duration: '2-4 hours',
            facilities: { parking: true, washrooms: true, guides: false, wheelchair: true, foodStalls: true },
            tags: ['Spiritual', 'Free Entry', 'Must Visit', 'Peaceful'],
            isTrending: true, isPopular: true, isFeatured: true,
        },
        {
            name: 'Jaisalmer Fort', city: 'Jaisalmer', state: 'Rajasthan',
            category: cat['Desert'],
            description: 'A magnificent golden-yellow sandstone fort that rises from the Thar Desert.',
            highlights: ['Living fort with inhabitants', 'Jain temples inside', 'Desert sunset views', 'Handicraft shops'],
            images: [
                'https://images.unsplash.com/photo-1575653042296-0b0e65c49bc8?w=800',
                'https://images.unsplash.com/photo-1583581626186-77a1d8c31d9f?w=800',
            ],
            thumbnailImage: 'https://images.unsplash.com/photo-1575653042296-0b0e65c49bc8?w=400',
            rating: 4.7, reviewCount: 1892,
            location: { type: 'Point', coordinates: [70.9062, 26.9124], address: 'Fort Rd, Jaisalmer 345001' },
            entryFee: { indian: 70, foreigner: 250 },
            openingHours: { open: '7:00 AM', close: '7:00 PM', days: 'All days' },
            bestTimeToVisit: 'October to February',
            duration: '3-4 hours',
            facilities: { parking: true, washrooms: true, guides: true, wheelchair: false, foodStalls: true },
            tags: ['Desert', 'Heritage', 'Golden Fort', 'Rajasthan'],
            isTrending: false, isPopular: true, isFeatured: true,
        },
    ]);
    console.log('✅ Tourist Places seeded');

    // Hotels
    const hotels = await Hotel.insertMany([
        {
            name: 'Hotel Rambagh Palace', city: 'Jaipur', state: 'Rajasthan',
            address: 'Bhawani Singh Road, Jaipur 302005',
            description: 'Former royal residence turned heritage hotel. Experience Rajasthani royalty.',
            images: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800'],
            thumbnailImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400',
            rating: 4.8, reviewCount: 1234, pricePerNight: 8500, starRating: 5,
            amenities: ['WiFi', 'Pool', 'Spa', 'Restaurant', 'Gym', 'Parking', 'AC', 'Room Service', 'Heritage Walk'],
            location: { type: 'Point', coordinates: [75.8100, 26.9050] },
            nearbyPlace: places[0]._id, isFeatured: true,
        },
        {
            name: 'Hotel Pearl Palace', city: 'Jaipur', state: 'Rajasthan',
            address: 'Hari Kishan Somani Marg, Hathroi Fort, Jaipur',
            description: 'Award-winning budget hotel with rooftop restaurant and Rajasthani decor.',
            images: ['https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800'],
            thumbnailImage: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=400',
            rating: 4.5, reviewCount: 876, pricePerNight: 1800, starRating: 3,
            amenities: ['WiFi', 'Restaurant', 'Parking', 'AC', 'Room Service'],
            location: { type: 'Point', coordinates: [75.8200, 26.9200] },
            nearbyPlace: places[0]._id, isFeatured: false,
        },
        {
            name: 'Taj Fort Aguada Resort', city: 'Goa', state: 'Goa',
            address: 'Sinquerim, Candolim, Goa 403515',
            description: 'Luxury beachfront resort overlooking the Arabian Sea with world-class amenities.',
            images: ['https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800'],
            thumbnailImage: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400',
            rating: 4.7, reviewCount: 2156, pricePerNight: 12000, starRating: 5,
            amenities: ['WiFi', 'Beach Access', 'Pool', 'Spa', 'Gym', 'Restaurant', 'Bar', 'Water Sports'],
            location: { type: 'Point', coordinates: [73.7601, 15.5220] },
            nearbyPlace: places[2]._id, isFeatured: true,
        },
        {
            name: 'The Manali Inn', city: 'Manali', state: 'Himachal Pradesh',
            address: 'Old Manali, Kullu, Manali HP 175131',
            description: 'Cozy mountain retreat with stunning views of snow-capped peaks.',
            images: ['https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800'],
            thumbnailImage: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400',
            rating: 4.4, reviewCount: 654, pricePerNight: 2500, starRating: 3,
            amenities: ['WiFi', 'Restaurant', 'Bonfire', 'Mountain View', 'Parking'],
            location: { type: 'Point', coordinates: [77.1892, 32.2396] },
            nearbyPlace: places[4]._id, isFeatured: false,
        },
        {
            name: 'Oberoi Amarvilas', city: 'Agra', state: 'Uttar Pradesh',
            address: 'Taj East Gate Road, Agra UP 282001',
            description: 'Unobstructed views of the Taj Mahal from every room. The most iconic hotel location in India.',
            images: ['https://images.unsplash.com/photo-1551016084-a0c8a94b9b63?w=800'],
            thumbnailImage: 'https://images.unsplash.com/photo-1551016084-a0c8a94b9b63?w=400',
            rating: 4.9, reviewCount: 3421, pricePerNight: 25000, starRating: 5,
            amenities: ['WiFi', 'Pool', 'Spa', 'Taj View Rooms', 'Multiple Restaurants', 'Butler Service'],
            location: { type: 'Point', coordinates: [78.0480, 27.1700] },
            nearbyPlace: places[3]._id, isFeatured: true,
        },
        {
            name: 'Kerala Houseboat Stay', city: 'Alleppey', state: 'Kerala',
            address: 'DTPC Jetty, Alleppey 688001',
            description: 'Traditional Kettuvallam houseboat with bedrooms, kitchen and a guide.',
            images: ['https://images.unsplash.com/photo-1580674684081-7617fbf3d745?w=800'],
            thumbnailImage: 'https://images.unsplash.com/photo-1580674684081-7617fbf3d745?w=400',
            rating: 4.6, reviewCount: 987, pricePerNight: 5500, starRating: 4,
            amenities: ['All Meals Included', 'Private Deck', 'AC Bedrooms', 'Cook', 'Backwater Cruise'],
            location: { type: 'Point', coordinates: [76.3400, 9.4990] },
            nearbyPlace: places[5]._id, isFeatured: true,
        },
    ]);
    console.log('✅ Hotels seeded');

    // Rooms
    const rooms = [];
    for (const hotel of hotels) {
        rooms.push(
            { hotel: hotel._id, name: 'Standard Room', type: 'Standard', pricePerNight: hotel.pricePerNight, maxGuests: 2, bedType: 'Double', amenities: ['WiFi', 'TV', 'AC', 'Hot Water'], totalRooms: 20 },
            { hotel: hotel._id, name: 'Deluxe Room', type: 'Deluxe', pricePerNight: hotel.pricePerNight * 1.4, maxGuests: 2, bedType: 'King', amenities: ['WiFi', 'TV', 'AC', 'Minibar', 'Balcony'], totalRooms: 15 },
            { hotel: hotel._id, name: 'Suite', type: 'Suite', pricePerNight: hotel.pricePerNight * 2.5, maxGuests: 4, bedType: 'King', amenities: ['WiFi', 'Smart TV', 'AC', 'Jacuzzi', 'Living Room', 'Minibar'], totalRooms: 5 },
        );
    }
    await Room.insertMany(rooms);
    console.log('✅ Rooms seeded');

    // Restaurants
    await Restaurant.insertMany([
        {
            name: 'Laxmi Misthan Bhandar', city: 'Jaipur', cuisine: ['Rajasthani', 'Indian', 'Vegetarian'],
            description: 'Legendary sweet shop and restaurant serving authentic Rajasthani cuisine since 1954.',
            thumbnailImage: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400',
            images: ['https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800'],
            rating: 4.6, reviewCount: 3421, priceForTwo: 400, isVegetarian: true,
            mustTryDishes: ['Dal Baati Churma', 'Ghewar', 'Pyaaz Kachori', 'Mawa Kachori'],
            tags: ['Legendary', 'Vegetarian', 'Local Favourite', 'Budget Friendly'],
            location: { type: 'Point', coordinates: [75.8267, 26.9239], address: 'MI Road, Jaipur' },
            openingHours: { open: '8:00 AM', close: '10:00 PM' },
            nearbyPlace: places[0]._id,
        },
        {
            name: 'Fisherman\'s Wharf', city: 'Goa', cuisine: ['Goan', 'Seafood'],
            description: 'Best seafood restaurant in Goa overlooking the Sal River.',
            thumbnailImage: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?w=400',
            images: ['https://images.unsplash.com/photo-1544148103-0773bf10d330?w=800'],
            rating: 4.5, reviewCount: 2109, priceForTwo: 1500,
            mustTryDishes: ['Fish Curry Rice', 'Prawn Masala', 'Crab Xacuti', 'Bebinca'],
            tags: ['Seafood', 'River View', 'Must Try'],
            location: { type: 'Point', coordinates: [73.7532, 15.5440], address: 'Cavelossim, South Goa' },
            openingHours: { open: '11:00 AM', close: '11:00 PM' },
            nearbyPlace: places[2]._id,
        },
        {
            name: 'Shankara Cafe', city: 'Manali', cuisine: ['Tibetan', 'North Indian', 'Continental'],
            description: 'Cozy cafe in Old Manali serving hearty meals and amazing mountain views.',
            thumbnailImage: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=400',
            images: ['https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=800'],
            rating: 4.3, reviewCount: 876, priceForTwo: 600,
            mustTryDishes: ['Thukpa', 'Momos', 'Trout Fish', 'Apple Crumble'],
            tags: ['Cafe', 'Mountain View', 'Cozy', 'Budget'],
            location: { type: 'Point', coordinates: [77.1892, 32.2396], address: 'Old Manali, HP' },
            openingHours: { open: '8:00 AM', close: '9:00 PM' },
            nearbyPlace: places[4]._id,
        },
        {
            name: 'Pind Balluchi', city: 'Delhi', cuisine: ['Punjabi', 'North Indian'],
            description: 'Authentic Punjabi dhaba experience with live folk music and tandoor specialties.',
            thumbnailImage: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400',
            images: ['https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800'],
            rating: 4.4, reviewCount: 1543, priceForTwo: 1200,
            mustTryDishes: ['Butter Chicken', 'Dal Makhani', 'Tandoori Roti', 'Lassi'],
            tags: ['Punjabi', 'Folk Music', 'Live Entertainment'],
            location: { type: 'Point', coordinates: [77.2090, 28.6139], address: 'Connaught Place, Delhi' },
            openingHours: { open: '12:00 PM', close: '11:00 PM' },
        },
    ]);
    console.log('✅ Restaurants seeded');

    // Transport
    await Transport.insertMany([
        { city: 'Jaipur', type: 'Cab', name: 'Ola/Uber', description: 'App-based ride hailing', baseFare: 50, perKmRate: 12, estimatedTime: '20-40 mins', availability: '24/7', icon: '🚕' },
        { city: 'Jaipur', type: 'Auto', name: 'Auto Rickshaw', description: 'Local three-wheeler', baseFare: 25, perKmRate: 8, estimatedTime: '15-30 mins', availability: '6 AM - 10 PM', icon: '🛺' },
        { city: 'Jaipur', type: 'Bus', name: 'RSRTC Bus', description: 'State government buses', baseFare: 10, perKmRate: 1.5, routes: ['Airport', 'Amer', 'City Center', 'Railway Station'], icon: '🚌' },
        { city: 'Goa', type: 'Local Taxi', name: 'Goa Taxi', description: 'Fixed-rate local taxis', baseFare: 100, perKmRate: 15, availability: '24/7', icon: '🚖' },
        { city: 'Goa', type: 'Cab', name: 'Rapido/Ola', description: 'App-based rides', baseFare: 50, perKmRate: 13, availability: '24/7', icon: '🚕' },
        { city: 'Manali', type: 'Local Taxi', name: 'Manali Taxi', description: 'Hill taxi service', baseFare: 200, perKmRate: 20, estimatedTime: '30-60 mins', availability: '6 AM - 8 PM', icon: '🚙' },
        { city: 'Delhi', type: 'Metro', name: 'Delhi Metro', description: 'Rapid transit system', baseFare: 10, perKmRate: 0, routes: ['Blue Line', 'Red Line', 'Yellow Line', 'Green Line', 'Orange Line'], availability: '5:30 AM - 11:30 PM', icon: '🚇' },
        { city: 'Mumbai', type: 'Train', name: 'Mumbai Local', description: 'Suburban railway network', baseFare: 5, perKmRate: 0, routes: ['Western Line', 'Central Line', 'Harbour Line'], availability: '4:30 AM - 1:00 AM', icon: '🚆' },
    ]);
    console.log('✅ Transport seeded');

    // Emergency
    await Emergency.insertMany([
        { name: 'SMS Hospital', type: 'Hospital', city: 'Jaipur', address: 'J.L.N. Marg, Jaipur 302004', phone: ['0141-2518887', '0141-2518886'], location: { type: 'Point', coordinates: [75.8197, 26.9040] } },
        { name: 'Jaipur Police HQ', type: 'Police', city: 'Jaipur', address: 'Police HQ, Rajasthan', phone: ['100', '0141-2227374'], location: { type: 'Point', coordinates: [75.8200, 26.9124] } },
        { name: 'Tourist Helpline', type: 'Tourist Help', city: 'Jaipur', address: 'Rajasthan Tourism Office', phone: ['1800-11-1363', '0141-5110595'], location: { type: 'Point', coordinates: [75.8267, 26.9239] } },
        { name: 'Goa Medical College', type: 'Hospital', city: 'Goa', address: 'Bambolim, Goa 403202', phone: ['0832-2458727', '108'], location: { type: 'Point', coordinates: [73.8658, 15.4645] } },
        { name: 'AIIMS Delhi', type: 'Hospital', city: 'Delhi', address: 'Ansari Nagar East, Delhi 110029', phone: ['011-26588500', '011-26589900'], location: { type: 'Point', coordinates: [77.2099, 28.5672] } },
        { name: 'National Emergency', type: 'Helpline', city: 'All India', address: 'Pan India Service', phone: ['112'], isAvailable24x7: true, location: { type: 'Point', coordinates: [77.2090, 28.6139] } },
    ]);
    console.log('✅ Emergency data seeded');

    console.log('\n🎉 Database seeded successfully! SmartTour is ready.');
    process.exit(0);
};

seed().catch(err => {
    console.error('❌ Seeding failed:', err);
    process.exit(1);
});
