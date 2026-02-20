import React, { useState, useEffect, useRef } from 'react';
import {
    View, Text, ScrollView, FlatList, TouchableOpacity, StyleSheet,
    Image, TextInput, StatusBar, Dimensions, RefreshControl, ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../../store/themeStore';
import { useAuthStore } from '../../store/authStore';
import { placesService, categoriesService } from '../../services/placesService';
import { PlaceCard } from '../../components/PlaceCard';
import { HotelCard } from '../../components/HotelCard';
import { hotelService } from '../../services/hotelService';
import { fontSizes, spacing, borderRadius } from '../../theme/colors';

const { width } = Dimensions.get('window');

const CATEGORIES = [
    { id: 'all', name: 'All', icon: '🌍' },
    { id: 'beach', name: 'Beach', icon: '🏖️' },
    { id: 'adventure', name: 'Adventure', icon: '🏔️' },
    { id: 'heritage', name: 'Heritage', icon: '🏛️' },
    { id: 'nature', name: 'Nature', icon: '🌿' },
    { id: 'spiritual', name: 'Spiritual', icon: '🕌' },
    { id: 'hill', name: 'Hill Station', icon: '⛰️' },
];

const HomeScreen = ({ navigation }) => {
    const { colors } = useThemeStore();
    const { user } = useAuthStore();
    const [featured, setFeatured] = useState([]);
    const [trending, setTrending] = useState([]);
    const [popular, setPopular] = useState([]);
    const [hotels, setHotels] = useState([]);
    const [selectedCat, setSelectedCat] = useState('all');
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [carouselIdx, setCarouselIdx] = useState(0);
    const flatRef = useRef(null);

    const loadData = async () => {
        try {
            const [feat, trend, pop, hotelData] = await Promise.all([
                placesService.getFeatured(),
                placesService.getTrending(),
                placesService.getPopular(),
                hotelService.getAll({ limit: 10 }),
            ]);
            setFeatured(feat.places || []);
            setTrending(trend.places || []);
            setPopular(pop.places || []);
            setHotels(hotelData.hotels || []);
        } catch (e) {
            console.log('Home load error:', e.message);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => { loadData(); }, []);

    useEffect(() => {
        if (featured.length === 0) return;
        const timer = setInterval(() => {
            const next = (carouselIdx + 1) % featured.length;
            setCarouselIdx(next);
            flatRef.current?.scrollToIndex({ index: next, animated: true });
        }, 3500);
        return () => clearInterval(timer);
    }, [carouselIdx, featured.length]);

    const SectionHeader = ({ title, subtitle, onSeeAll }) => (
        <View style={styles.sectionHeader}>
            <View>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>{title}</Text>
                {subtitle && <Text style={[styles.sectionSub, { color: colors.textSecondary }]}>{subtitle}</Text>}
            </View>
            {onSeeAll && (
                <TouchableOpacity onPress={onSeeAll}>
                    <Text style={[styles.seeAll, { color: colors.primary }]}>See All</Text>
                </TouchableOpacity>
            )}
        </View>
    );

    if (loading) {
        return (
            <View style={[styles.loadingContainer, { backgroundColor: colors.background }]}>
                <ActivityIndicator size="large" color={colors.primary} />
                <Text style={[styles.loadingText, { color: colors.textSecondary }]}>Discovering amazing places...</Text>
            </View>
        );
    }

    return (
        <View style={[styles.screen, { backgroundColor: colors.background }]}>
            <StatusBar barStyle="light-content" />
            <ScrollView
                showsVerticalScrollIndicator={false}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); loadData(); }} tintColor={colors.primary} />}
            >
                {/* Header Banner */}
                <LinearGradient colors={['#0B1D3A', '#0E3460', '#163B6E']} style={styles.headerBg}>
                    <View style={styles.headerTop}>
                        <View>
                            <Text style={styles.greeting}>Hello, {user?.name?.split(' ')[0] || 'Traveller'} 👋</Text>
                            <Text style={styles.headerSub}>Where do you want to go?</Text>
                        </View>
                        <TouchableOpacity style={styles.notifBtn}>
                            <Ionicons name="notifications-outline" size={24} color="#fff" />
                        </TouchableOpacity>
                    </View>

                    {/* Search Bar */}
                    <TouchableOpacity style={styles.searchBtn} onPress={() => navigation.navigate('SearchTab')} activeOpacity={0.9}>
                        <Ionicons name="search-outline" size={18} color="#9CA3AF" />
                        <Text style={styles.searchPlaceholder}>Search cities, places, hotels...</Text>
                        <View style={styles.searchFilter}>
                            <Ionicons name="options-outline" size={16} color="#fff" />
                        </View>
                    </TouchableOpacity>
                </LinearGradient>

                {/* Category Pills */}
                <View style={styles.catSection}>
                    <FlatList
                        data={CATEGORIES}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{ paddingHorizontal: spacing.xl, paddingVertical: spacing.md }}
                        keyExtractor={item => item.id}
                        renderItem={({ item }) => (
                            <TouchableOpacity
                                onPress={() => setSelectedCat(item.id)}
                                style={[styles.catPill, { backgroundColor: selectedCat === item.id ? colors.primary : `${colors.primary}18`, borderColor: selectedCat === item.id ? colors.primary : 'transparent', borderWidth: 1 }]}
                                activeOpacity={0.8}
                            >
                                <Text style={styles.catIcon}>{item.icon}</Text>
                                <Text style={[styles.catName, { color: selectedCat === item.id ? '#fff' : colors.text }]}>{item.name}</Text>
                            </TouchableOpacity>
                        )}
                    />
                </View>

                {/* Featured Carousel */}
                {featured.length > 0 && (
                    <View style={styles.section}>
                        <SectionHeader title="✨ Featured Destinations" subtitle="Handpicked for you" onSeeAll={() => navigation.navigate('SearchTab')} />
                        <FlatList
                            ref={flatRef}
                            data={featured}
                            horizontal
                            pagingEnabled
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={{ paddingLeft: spacing.xl }}
                            keyExtractor={item => item._id}
                            renderItem={({ item }) => (
                                <TouchableOpacity onPress={() => navigation.navigate('PlaceDetail', { placeId: item._id })} activeOpacity={0.9}>
                                    <View style={styles.featuredCard}>
                                        <Image source={{ uri: item.thumbnailImage || item.images?.[0] }} style={styles.featuredImg} />
                                        <LinearGradient colors={['transparent', 'rgba(0,0,0,0.8)']} style={styles.featuredOverlay}>
                                            <View style={[styles.catTagBadge, { backgroundColor: `${colors.primary}CC` }]}>
                                                <Text style={styles.catTagText}>{item.category?.icon} {item.category?.name}</Text>
                                            </View>
                                            <Text style={styles.featuredName}>{item.name}</Text>
                                            <View style={styles.featuredRow}>
                                                <Ionicons name="location" size={12} color="#fff" />
                                                <Text style={styles.featuredCity}> {item.city}</Text>
                                                <View style={styles.ratingBadge}>
                                                    <Ionicons name="star" size={11} color="#F59E0B" />
                                                    <Text style={styles.ratingText}> {item.rating?.toFixed(1)}</Text>
                                                </View>
                                            </View>
                                        </LinearGradient>
                                    </View>
                                </TouchableOpacity>
                            )}
                        />
                        {/* Dots */}
                        <View style={styles.dots}>
                            {featured.map((_, i) => (
                                <View key={i} style={[styles.dot, { backgroundColor: i === carouselIdx ? colors.primary : colors.border }]} />
                            ))}
                        </View>
                    </View>
                )}

                {/* Trending */}
                {trending.length > 0 && (
                    <View style={styles.section}>
                        <SectionHeader title="🔥 Trending Now" subtitle="Most visited this week" onSeeAll={() => navigation.navigate('SearchTab')} />
                        <FlatList
                            data={trending}
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={{ paddingLeft: spacing.xl }}
                            keyExtractor={item => item._id}
                            renderItem={({ item }) => (
                                <PlaceCard place={item} onPress={() => navigation.navigate('PlaceDetail', { placeId: item._id })} />
                            )}
                        />
                    </View>
                )}

                {/* Quick Actions */}
                <View style={[styles.quickSection, { backgroundColor: colors.surface }]}>
                    <Text style={[styles.sectionTitle, { color: colors.text, paddingHorizontal: spacing.xl, paddingTop: spacing.lg }]}>🚀 Quick Explore</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.quickRow}>
                        {[
                            { icon: '🏨', label: 'Hotels', action: () => navigation.navigate('HotelList', { city: 'Jaipur' }) },
                            { icon: '🍽️', label: 'Food', action: () => navigation.navigate('RestaurantList', { city: 'Jaipur' }) },
                            { icon: '🚗', label: 'Transport', action: () => navigation.navigate('Transport', { city: 'Jaipur' }) },
                            { icon: '🗺️', label: 'Plan Trip', action: () => navigation.navigate('TripTab') },
                            { icon: '🤖', label: 'AI Chat', action: () => navigation.navigate('ChatTab') },
                            { icon: '🆘', label: 'Emergency', action: () => navigation.navigate('ProfileTab') },
                        ].map((item, i) => (
                            <TouchableOpacity key={i} style={[styles.quickBtn, { backgroundColor: colors.background }]} onPress={item.action} activeOpacity={0.85}>
                                <Text style={styles.quickIcon}>{item.icon}</Text>
                                <Text style={[styles.quickLabel, { color: colors.text }]}>{item.label}</Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                {/* Hotels */}
                {hotels.length > 0 && (
                    <View style={styles.section}>
                        <SectionHeader title="🏨 Top Hotels" subtitle="Best stays near popular spots" onSeeAll={() => navigation.navigate('HotelList', { city: '' })} />
                        <FlatList
                            data={hotels}
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={{ paddingLeft: spacing.xl }}
                            keyExtractor={item => item._id}
                            renderItem={({ item }) => (
                                <HotelCard hotel={item} onPress={() => navigation.navigate('HotelDetail', { hotelId: item._id })} />
                            )}
                        />
                    </View>
                )}

                {/* Popular */}
                {popular.length > 0 && (
                    <View style={[styles.section, { marginBottom: 80 }]}>
                        <SectionHeader title="⭐ Most Popular" subtitle="Top-rated across India" onSeeAll={() => navigation.navigate('SearchTab')} />
                        {popular.slice(0, 4).map(place => (
                            <TouchableOpacity
                                key={place._id}
                                style={[styles.listCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}
                                onPress={() => navigation.navigate('PlaceDetail', { placeId: place._id })}
                                activeOpacity={0.85}
                            >
                                <Image source={{ uri: place.thumbnailImage || place.images?.[0] }} style={styles.listImg} />
                                <View style={styles.listContent}>
                                    <Text style={[styles.listName, { color: colors.text }]} numberOfLines={1}>{place.name}</Text>
                                    <View style={styles.listRow}>
                                        <Ionicons name="location-outline" size={12} color={colors.primary} />
                                        <Text style={[styles.listCity, { color: colors.textSecondary }]}> {place.city}, {place.state}</Text>
                                    </View>
                                    <View style={styles.listRow}>
                                        <Ionicons name="star" size={12} color="#F59E0B" />
                                        <Text style={[styles.listRating, { color: colors.text }]}> {place.rating?.toFixed(1)}</Text>
                                        {place.entryFee?.indian === 0 && (
                                            <View style={[styles.freeBadge, { backgroundColor: `${colors.success}20` }]}>
                                                <Text style={[styles.freeBadgeText, { color: colors.success }]}>Free Entry</Text>
                                            </View>
                                        )}
                                    </View>
                                </View>
                                <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
                            </TouchableOpacity>
                        ))}
                    </View>
                )}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    screen: { flex: 1 },
    loadingContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
    loadingText: { marginTop: 12, fontSize: fontSizes.md },
    headerBg: { paddingTop: 52, paddingBottom: 24, paddingHorizontal: spacing.xl },
    headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: spacing.lg },
    greeting: { color: '#fff', fontSize: fontSizes.xl, fontWeight: '800' },
    headerSub: { color: 'rgba(255,255,255,0.6)', fontSize: fontSizes.sm, marginTop: 2 },
    notifBtn: { padding: 8, backgroundColor: 'rgba(255,255,255,0.12)', borderRadius: borderRadius.full },
    searchBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: borderRadius.xl, padding: spacing.md, gap: spacing.sm },
    searchPlaceholder: { flex: 1, color: '#9CA3AF', fontSize: fontSizes.md },
    searchFilter: { backgroundColor: '#0B1D3A', borderRadius: borderRadius.md, padding: 6 },
    catSection: {},
    catPill: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 8, borderRadius: borderRadius.full, marginRight: spacing.sm, gap: 4 },
    catIcon: { fontSize: 14 },
    catName: { fontSize: fontSizes.sm, fontWeight: '600' },
    section: { marginBottom: spacing.xl },
    sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', paddingHorizontal: spacing.xl, marginBottom: spacing.md },
    sectionTitle: { fontSize: fontSizes.lg, fontWeight: '800' },
    sectionSub: { fontSize: fontSizes.xs, marginTop: 2 },
    seeAll: { fontSize: fontSizes.sm, fontWeight: '700', marginTop: 2 },
    featuredCard: { width: width - 60, height: 220, borderRadius: borderRadius.xl, overflow: 'hidden', marginRight: 12 },
    featuredImg: { width: '100%', height: '100%', resizeMode: 'cover' },
    featuredOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 16, paddingTop: 40 },
    catTagBadge: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 3, borderRadius: borderRadius.full, marginBottom: 6 },
    catTagText: { color: '#fff', fontSize: fontSizes.xs, fontWeight: '700' },
    featuredName: { color: '#fff', fontSize: fontSizes.xl, fontWeight: '800', marginBottom: 4 },
    featuredRow: { flexDirection: 'row', alignItems: 'center' },
    featuredCity: { color: 'rgba(255,255,255,0.8)', fontSize: fontSizes.xs, flex: 1 },
    ratingBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)', paddingHorizontal: 8, paddingVertical: 3, borderRadius: borderRadius.full },
    ratingText: { color: '#fff', fontSize: fontSizes.xs, fontWeight: '700' },
    dots: { flexDirection: 'row', justifyContent: 'center', marginTop: spacing.md, gap: 4 },
    dot: { width: 6, height: 6, borderRadius: 3 },
    quickSection: { marginHorizontal: spacing.xl, borderRadius: borderRadius.xl, marginBottom: spacing.xl, elevation: 2, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8 },
    quickRow: { paddingHorizontal: spacing.lg, paddingBottom: spacing.lg, gap: spacing.sm },
    quickBtn: { alignItems: 'center', padding: spacing.md, borderRadius: borderRadius.lg, minWidth: 72 },
    quickIcon: { fontSize: 28, marginBottom: 4 },
    quickLabel: { fontSize: fontSizes.xs, fontWeight: '600' },
    listCard: { flexDirection: 'row', alignItems: 'center', marginHorizontal: spacing.xl, marginBottom: spacing.md, borderRadius: borderRadius.lg, overflow: 'hidden', borderWidth: 1, padding: spacing.sm, gap: spacing.md },
    listImg: { width: 70, height: 70, borderRadius: borderRadius.md, resizeMode: 'cover' },
    listContent: { flex: 1 },
    listName: { fontSize: fontSizes.md, fontWeight: '700', marginBottom: 4 },
    listRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 2 },
    listCity: { fontSize: fontSizes.xs },
    listRating: { fontSize: fontSizes.xs, fontWeight: '600' },
    freeBadge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: borderRadius.full, marginLeft: 6 },
    freeBadgeText: { fontSize: 9, fontWeight: '700' },
});

export default HomeScreen;
