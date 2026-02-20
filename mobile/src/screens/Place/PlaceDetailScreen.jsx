import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet, Dimensions, ActivityIndicator, FlatList } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../../store/themeStore';
import { useAuthStore } from '../../store/authStore';
import { placesService, weatherService } from '../../services/placesService';
import { hotelService } from '../../services/hotelService';
import { userService } from '../../services/tripService';
import { fontSizes, spacing, borderRadius } from '../../theme/colors';

const { width, height } = Dimensions.get('window');

const PlaceDetailScreen = ({ route, navigation }) => {
    const { placeId } = route.params;
    const { colors } = useThemeStore();
    const { user, toggleFavourite } = useAuthStore();
    const [place, setPlace] = useState(null);
    const [hotels, setHotels] = useState([]);
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('Overview');
    const isFav = user?.favourites?.includes(placeId);

    useEffect(() => {
        const load = async () => {
            try {
                const placeData = await placesService.getById(placeId);
                setPlace(placeData.place);
                const [hotelData, weatherData] = await Promise.all([
                    hotelService.getAll({ city: placeData.place.city }),
                    weatherService.getWeather(placeData.place.city).catch(() => null),
                ]);
                setHotels(hotelData.hotels?.slice(0, 4) || []);
                if (weatherData) setWeather(weatherData.weather);
            } catch (e) { console.log(e.message); }
            finally { setLoading(false); }
        };
        load();
    }, [placeId]);

    const handleFavourite = async () => {
        toggleFavourite(placeId);
        try { await userService.toggleFavourite(placeId); } catch { }
    };

    const TABS = ['Overview', 'Info', 'Hotels', 'Tips'];

    if (loading) return (
        <View style={[styles.loading, { backgroundColor: colors.background }]}>
            <ActivityIndicator size="large" color={colors.primary} />
        </View>
    );

    if (!place) return (
        <View style={[styles.loading, { backgroundColor: colors.background }]}>
            <Text style={{ color: colors.text }}>Place not found</Text>
        </View>
    );

    return (
        <View style={[styles.screen, { backgroundColor: colors.background }]}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Hero Image */}
                <View style={styles.hero}>
                    <Image source={{ uri: place.images?.[0] || place.thumbnailImage }} style={styles.heroImg} />
                    <LinearGradient colors={['rgba(0,0,0,0.5)', 'transparent', 'rgba(0,0,0,0.6)']} style={styles.heroGrad}>
                        {/* Back button */}
                        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
                            <Ionicons name="arrow-back" size={22} color="#fff" />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.favBtn} onPress={handleFavourite}>
                            <Ionicons name={isFav ? 'heart' : 'heart-outline'} size={22} color={isFav ? '#EF4444' : '#fff'} />
                        </TouchableOpacity>
                    </LinearGradient>
                    {/* Category Badge */}
                    <View style={[styles.catBadge, { backgroundColor: colors.primary }]}>
                        <Text style={styles.catBadgeText}>{place.category?.icon} {place.category?.name}</Text>
                    </View>
                </View>

                {/* Basic Info */}
                <View style={[styles.infoCard, { backgroundColor: colors.surface }]}>
                    <Text style={[styles.placeName, { color: colors.text }]}>{place.name}</Text>
                    <View style={styles.row}>
                        <Ionicons name="location" size={14} color={colors.primary} />
                        <Text style={[styles.location, { color: colors.textSecondary }]}> {place.city}, {place.state}</Text>
                    </View>
                    <View style={styles.statsRow}>
                        <View style={styles.stat}>
                            <Ionicons name="star" size={16} color="#F59E0B" />
                            <Text style={[styles.statValue, { color: colors.text }]}> {place.rating?.toFixed(1)}</Text>
                            <Text style={[styles.statLabel, { color: colors.textMuted }]}>({place.reviewCount} reviews)</Text>
                        </View>
                        <View style={[styles.divVert, { backgroundColor: colors.border }]} />
                        <View style={styles.stat}>
                            <Ionicons name="time-outline" size={16} color={colors.primary} />
                            <Text style={[styles.statValue, { color: colors.text }]}> {place.duration || '2-3 hrs'}</Text>
                        </View>
                        <View style={[styles.divVert, { backgroundColor: colors.border }]} />
                        <View style={styles.stat}>
                            <Ionicons name="ticket-outline" size={16} color={colors.primary} />
                            <Text style={[styles.statValue, { color: colors.text }]}> {place.entryFee?.indian === 0 ? 'Free' : `₹${place.entryFee?.indian}`}</Text>
                        </View>
                    </View>
                </View>

                {/* Weather Widget */}
                {weather && (
                    <View style={[styles.weatherCard, { backgroundColor: '#0B1D3A' }]}>
                        <View>
                            <Text style={styles.weatherCity}>Weather in {weather.city}</Text>
                            <Text style={styles.weatherTemp}>{weather.temperature}°C</Text>
                            <Text style={styles.weatherDesc}>{weather.description}</Text>
                        </View>
                        <View style={styles.weatherRight}>
                            <Text style={styles.weatherIcon}>🌤️</Text>
                            <Text style={styles.weatherStat}>💧 {weather.humidity}%</Text>
                            <Text style={styles.weatherStat}>💨 {weather.windSpeed} km/h</Text>
                        </View>
                    </View>
                )}

                {/* Tabs */}
                <View style={[styles.tabBar, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                    {TABS.map(tab => (
                        <TouchableOpacity key={tab} style={[styles.tab, activeTab === tab && { borderBottomColor: colors.primary, borderBottomWidth: 2 }]} onPress={() => setActiveTab(tab)}>
                            <Text style={[styles.tabText, { color: activeTab === tab ? colors.primary : colors.textMuted, fontWeight: activeTab === tab ? '700' : '500' }]}>{tab}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Tab Content */}
                <View style={styles.tabContent}>
                    {activeTab === 'Overview' && (
                        <>
                            <Text style={[styles.sectionTitle, { color: colors.text }]}>About</Text>
                            <Text style={[styles.description, { color: colors.textSecondary }]}>{place.description}</Text>
                            {place.history && (<>
                                <Text style={[styles.sectionTitle, { color: colors.text }]}>History</Text>
                                <Text style={[styles.description, { color: colors.textSecondary }]}>{place.history}</Text>
                            </>)}
                            {place.highlights?.length > 0 && (<>
                                <Text style={[styles.sectionTitle, { color: colors.text }]}>Highlights</Text>
                                {place.highlights.map((h, i) => (
                                    <View key={i} style={styles.highlight}>
                                        <Ionicons name="checkmark-circle" size={16} color={colors.primary} />
                                        <Text style={[styles.highlightText, { color: colors.textSecondary }]}> {h}</Text>
                                    </View>
                                ))}
                            </>)}
                        </>
                    )}

                    {activeTab === 'Info' && (
                        <>
                            {[
                                { label: 'Best Time to Visit', value: place.bestTimeToVisit, icon: 'calendar-outline' },
                                { label: 'Opening Hours', value: `${place.openingHours?.open} - ${place.openingHours?.close}`, icon: 'time-outline' },
                                { label: 'Operating Days', value: place.openingHours?.days, icon: 'today-outline' },
                                { label: 'Entry Fee (Indian)', value: place.entryFee?.indian === 0 ? 'Free' : `₹${place.entryFee?.indian}`, icon: 'ticket-outline' },
                                { label: 'Entry Fee (Foreign)', value: `₹${place.entryFee?.foreigner}`, icon: 'ticket-outline' },
                            ].map((item, i) => item.value && (
                                <View key={i} style={[styles.infoRow, { borderBottomColor: colors.border }]}>
                                    <Ionicons name={item.icon} size={18} color={colors.primary} />
                                    <View style={{ marginLeft: 12 }}>
                                        <Text style={[styles.infoLabel, { color: colors.textMuted }]}>{item.label}</Text>
                                        <Text style={[styles.infoValue, { color: colors.text }]}>{item.value}</Text>
                                    </View>
                                </View>
                            ))}
                            <Text style={[styles.sectionTitle, { color: colors.text }]}>Facilities</Text>
                            <View style={styles.facilities}>
                                {Object.entries(place.facilities || {}).map(([key, val]) => (
                                    <View key={key} style={[styles.facilityChip, { backgroundColor: val ? `${colors.primary}20` : colors.background, borderColor: val ? colors.primary : colors.border }]}>
                                        <Ionicons name={val ? 'checkmark-circle' : 'close-circle'} size={14} color={val ? colors.primary : colors.textMuted} />
                                        <Text style={[styles.facilityText, { color: val ? colors.primary : colors.textMuted }]}> {key.replace(/([A-Z])/g, ' $1').trim()}</Text>
                                    </View>
                                ))}
                            </View>
                        </>
                    )}

                    {activeTab === 'Hotels' && (
                        <>
                            <Text style={[styles.sectionTitle, { color: colors.text }]}>Nearby Hotels in {place.city}</Text>
                            {hotels.map(hotel => (
                                <TouchableOpacity key={hotel._id} style={[styles.hotelRow, { backgroundColor: colors.card, borderColor: colors.cardBorder }]} onPress={() => navigation.navigate('HotelDetail', { hotelId: hotel._id })}>
                                    <Image source={{ uri: hotel.thumbnailImage }} style={styles.hotelThumb} />
                                    <View style={{ flex: 1 }}>
                                        <Text style={[styles.hotelName, { color: colors.text }]} numberOfLines={1}>{hotel.name}</Text>
                                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                            <Ionicons name="star" size={12} color="#F59E0B" />
                                            <Text style={[{ fontSize: fontSizes.xs, color: colors.textSecondary, marginLeft: 2 }]}>{hotel.rating?.toFixed(1)}</Text>
                                        </View>
                                        <Text style={[styles.hotelPrice, { color: colors.primary }]}>₹{hotel.pricePerNight?.toLocaleString()}/night</Text>
                                    </View>
                                    <TouchableOpacity style={[styles.bookNowBtn, { backgroundColor: colors.primary }]} onPress={() => navigation.navigate('HotelDetail', { hotelId: hotel._id })}>
                                        <Text style={styles.bookNowText}>Book</Text>
                                    </TouchableOpacity>
                                </TouchableOpacity>
                            ))}
                            <TouchableOpacity style={[styles.viewAllBtn, { borderColor: colors.primary }]} onPress={() => navigation.navigate('HotelList', { city: place.city })}>
                                <Text style={[styles.viewAllText, { color: colors.primary }]}>View All Hotels in {place.city}</Text>
                            </TouchableOpacity>
                        </>
                    )}

                    {activeTab === 'Tips' && (
                        <>
                            {place.tags?.length > 0 && (<>
                                <Text style={[styles.sectionTitle, { color: colors.text }]}>Tags</Text>
                                <View style={styles.tags}>
                                    {place.tags.map((tag, i) => (
                                        <View key={i} style={[styles.tag, { backgroundColor: `${colors.primary}20` }]}>
                                            <Text style={[styles.tagText, { color: colors.primary }]}>{tag}</Text>
                                        </View>
                                    ))}
                                </View>
                            </>)}
                            <Text style={[styles.sectionTitle, { color: colors.text }]}>Travel Tips</Text>
                            {[
                                `Visit during ${place.bestTimeToVisit} for the best experience.`,
                                `Entry fee: ₹${place.entryFee?.indian || 0} for Indians, ₹${place.entryFee?.foreigner || 0} for foreigners.`,
                                'Carry water and sunscreen, especially during summer months.',
                                'Early morning visits (before 10am) avoid crowds and give better photo opportunities.',
                                'Hire a local guide for deeper historical insights.',
                            ].map((tip, i) => (
                                <View key={i} style={styles.tipRow}>
                                    <Text style={styles.tipBullet}>💡</Text>
                                    <Text style={[styles.tipText, { color: colors.textSecondary }]}>{tip}</Text>
                                </View>
                            ))}
                        </>
                    )}
                </View>
            </ScrollView>

            {/* Bottom Actions */}
            <View style={[styles.bottomBar, { backgroundColor: colors.surface, borderTopColor: colors.border }]}>
                <TouchableOpacity style={[styles.actionBtn, { backgroundColor: `${colors.primary}20`, borderColor: colors.primary }]} onPress={() => navigation.navigate('RestaurantList', { city: place.city })}>
                    <Ionicons name="restaurant-outline" size={18} color={colors.primary} />
                    <Text style={[styles.actionBtnText, { color: colors.primary }]}>Food</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.actionBtn, { backgroundColor: `${colors.primary}20`, borderColor: colors.primary }]} onPress={() => navigation.navigate('Transport', { city: place.city })}>
                    <Ionicons name="car-outline" size={18} color={colors.primary} />
                    <Text style={[styles.actionBtnText, { color: colors.primary }]}>Transport</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.planBtn, { backgroundColor: colors.primary }]} onPress={() => navigation.navigate('HotelList', { city: place.city })}>
                    <Ionicons name="bed-outline" size={18} color="#0B1D3A" />
                    <Text style={styles.planBtnText}>Book Hotel</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    screen: { flex: 1 },
    loading: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    hero: { height: 300, position: 'relative' },
    heroImg: { width: '100%', height: '100%', resizeMode: 'cover' },
    heroGrad: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, justifyContent: 'space-between', flexDirection: 'row', padding: spacing.xl, paddingTop: 50 },
    backBtn: { backgroundColor: 'rgba(0,0,0,0.4)', padding: 8, borderRadius: borderRadius.full, alignSelf: 'flex-start' },
    favBtn: { backgroundColor: 'rgba(0,0,0,0.4)', padding: 8, borderRadius: borderRadius.full, alignSelf: 'flex-start' },
    catBadge: { position: 'absolute', bottom: 16, left: 16, paddingHorizontal: 12, paddingVertical: 5, borderRadius: borderRadius.full },
    catBadgeText: { color: '#fff', fontSize: fontSizes.xs, fontWeight: '700' },
    infoCard: { margin: spacing.xl, borderRadius: borderRadius.xl, padding: spacing.lg, elevation: 4, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 8, marginTop: -24 },
    placeName: { fontSize: fontSizes.xxl, fontWeight: '900', marginBottom: spacing.sm },
    row: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md },
    location: { fontSize: fontSizes.sm },
    statsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingTop: spacing.md, borderTopWidth: 1, borderTopColor: '#E5E7EB' },
    stat: { flexDirection: 'row', alignItems: 'center' },
    statValue: { fontSize: fontSizes.sm, fontWeight: '700' },
    statLabel: { fontSize: fontSizes.xs },
    divVert: { width: 1, height: 24 },
    weatherCard: { marginHorizontal: spacing.xl, borderRadius: borderRadius.xl, padding: spacing.lg, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md },
    weatherCity: { color: 'rgba(255,255,255,0.7)', fontSize: fontSizes.xs, marginBottom: 4 },
    weatherTemp: { color: '#fff', fontSize: fontSizes.xxxl, fontWeight: '800' },
    weatherDesc: { color: 'rgba(255,255,255,0.8)', fontSize: fontSizes.sm, textTransform: 'capitalize' },
    weatherRight: { alignItems: 'flex-end' },
    weatherIcon: { fontSize: 36, marginBottom: 6 },
    weatherStat: { color: 'rgba(255,255,255,0.7)', fontSize: fontSizes.xs },
    tabBar: { flexDirection: 'row', borderBottomWidth: 1, marginHorizontal: spacing.xl, marginBottom: spacing.md },
    tab: { flex: 1, paddingVertical: spacing.md, alignItems: 'center' },
    tabText: { fontSize: fontSizes.sm },
    tabContent: { paddingHorizontal: spacing.xl, paddingBottom: 100 },
    sectionTitle: { fontSize: fontSizes.lg, fontWeight: '800', marginBottom: spacing.sm, marginTop: spacing.md },
    description: { fontSize: fontSizes.md, lineHeight: 22 },
    highlight: { flexDirection: 'row', alignItems: 'center', paddingVertical: 4 },
    highlightText: { fontSize: fontSizes.md },
    infoRow: { flexDirection: 'row', alignItems: 'flex-start', paddingVertical: spacing.md, borderBottomWidth: 1 },
    infoLabel: { fontSize: fontSizes.xs },
    infoValue: { fontSize: fontSizes.md, fontWeight: '600' },
    facilities: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
    facilityChip: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 6, borderRadius: borderRadius.full, borderWidth: 1 },
    facilityText: { fontSize: fontSizes.xs, fontWeight: '600' },
    hotelRow: { flexDirection: 'row', alignItems: 'center', padding: spacing.sm, borderRadius: borderRadius.lg, borderWidth: 1, marginBottom: spacing.md, gap: spacing.md },
    hotelThumb: { width: 70, height: 60, borderRadius: borderRadius.md, resizeMode: 'cover' },
    hotelName: { fontSize: fontSizes.sm, fontWeight: '700', marginBottom: 2 },
    hotelPrice: { fontSize: fontSizes.sm, fontWeight: '700', marginTop: 2 },
    bookNowBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: borderRadius.lg },
    bookNowText: { color: '#fff', fontSize: fontSizes.xs, fontWeight: '700' },
    viewAllBtn: { paddingVertical: 14, borderRadius: borderRadius.xl, borderWidth: 1.5, alignItems: 'center', marginTop: spacing.sm },
    viewAllText: { fontSize: fontSizes.md, fontWeight: '600' },
    tags: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginBottom: spacing.md },
    tag: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: borderRadius.full },
    tagText: { fontSize: fontSizes.sm, fontWeight: '600' },
    tipRow: { flexDirection: 'row', marginBottom: spacing.md, gap: spacing.sm },
    tipBullet: { fontSize: fontSizes.base, marginTop: 2 },
    tipText: { flex: 1, fontSize: fontSizes.md, lineHeight: 22 },
    bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', padding: spacing.lg, borderTopWidth: 1, gap: spacing.sm },
    actionBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 12, borderRadius: borderRadius.xl, borderWidth: 1.5, gap: 4 },
    actionBtnText: { fontSize: fontSizes.sm, fontWeight: '700' },
    planBtn: { flex: 2, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 12, borderRadius: borderRadius.xl, gap: 4 },
    planBtnText: { color: '#0B1D3A', fontSize: fontSizes.md, fontWeight: '800' },
});

export default PlaceDetailScreen;
