import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet, StatusBar, ActivityIndicator, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../../store/themeStore';
import { searchService } from '../../services/placesService';
import { PlaceCard } from '../../components/PlaceCard';
import { fontSizes, spacing, borderRadius } from '../../theme/colors';

const POPULAR_SEARCHES = ['Jaipur', 'Goa', 'Manali', 'Kerala', 'Agra', 'Shimla', 'Ladakh', 'Ooty'];
const FILTERS = ['All', 'Places', 'Hotels', 'Restaurants'];

const SearchScreen = ({ navigation }) => {
    const { colors } = useThemeStore();
    const [query, setQuery] = useState('');
    const [results, setResults] = useState(null);
    const [loading, setLoading] = useState(false);
    const [activeFilter, setActiveFilter] = useState('All');
    const inputRef = useRef(null);

    const handleSearch = async (q = query) => {
        if (!q.trim()) return;
        setLoading(true);
        try {
            const typeMap = { All: 'all', Places: 'place', Hotels: 'hotel', Restaurants: 'restaurant' };
            const data = await searchService.search({ q: q.trim(), type: typeMap[activeFilter] });
            setResults(data.results);
        } catch { setResults({ places: [], hotels: [], restaurants: [] }); }
        finally { setLoading(false); }
    };

    const quickSearch = (term) => {
        setQuery(term);
        handleSearch(term);
    };

    return (
        <View style={[styles.screen, { backgroundColor: colors.background }]}>
            <StatusBar barStyle="dark-content" />

            {/* Header */}
            <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
                <Text style={[styles.title, { color: colors.text }]}>🔍 Search</Text>
                <View style={[styles.searchRow, { backgroundColor: colors.background, borderColor: colors.border }]}>
                    <Ionicons name="search-outline" size={18} color={colors.textMuted} />
                    <TextInput
                        ref={inputRef}
                        value={query}
                        onChangeText={setQuery}
                        onSubmitEditing={() => handleSearch()}
                        placeholder="Search destinations, hotels, food..."
                        placeholderTextColor={colors.textMuted}
                        style={[styles.input, { color: colors.text }]}
                        returnKeyType="search"
                    />
                    {query.length > 0 && (
                        <TouchableOpacity onPress={() => { setQuery(''); setResults(null); }}>
                            <Ionicons name="close-circle" size={18} color={colors.textMuted} />
                        </TouchableOpacity>
                    )}
                </View>

                {/* Filters */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: spacing.sm }}>
                    {FILTERS.map(f => (
                        <TouchableOpacity
                            key={f}
                            onPress={() => { setActiveFilter(f); if (query) handleSearch(); }}
                            style={[styles.filterPill, { backgroundColor: activeFilter === f ? colors.primary : colors.background, borderColor: activeFilter === f ? colors.primary : colors.border }]}
                        >
                            <Text style={[styles.filterText, { color: activeFilter === f ? '#fff' : colors.textSecondary }]}>{f}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            {/* Content */}
            {loading && <View style={styles.center}><ActivityIndicator size="large" color={colors.primary} /></View>}

            {!loading && !results && (
                <ScrollView contentContainerStyle={styles.emptyState}>
                    <Text style={styles.bigEmoji}>🌍</Text>
                    <Text style={[styles.emptyTitle, { color: colors.text }]}>Discover India</Text>
                    <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>Search for destinations, hotels, restaurants</Text>
                    <Text style={[styles.popularLabel, { color: colors.text }]}>Popular Searches</Text>
                    <View style={styles.popularGrid}>
                        {POPULAR_SEARCHES.map(term => (
                            <TouchableOpacity key={term} onPress={() => quickSearch(term)} style={[styles.popularChip, { backgroundColor: `${colors.primary}20`, borderColor: colors.primary }]}>
                                <Text style={[styles.popularText, { color: colors.primary }]}>{term}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </ScrollView>
            )}

            {!loading && results && (
                <ScrollView contentContainerStyle={{ padding: spacing.xl }}>
                    {/* Places */}
                    {results.places?.length > 0 && (
                        <>
                            <Text style={[styles.sectionTitle, { color: colors.text }]}>📍 Tourist Places ({results.places.length})</Text>
                            {results.places.map(place => (
                                <TouchableOpacity
                                    key={place._id}
                                    style={[styles.resultCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}
                                    onPress={() => navigation.navigate('HomeTab', { screen: 'PlaceDetail', params: { placeId: place._id } })}
                                >
                                    <View style={[styles.resultIcon, { backgroundColor: `${colors.primary}20` }]}>
                                        <Text style={{ fontSize: 20 }}>{place.category?.icon || '🏛️'}</Text>
                                    </View>
                                    <View style={{ flex: 1 }}>
                                        <Text style={[styles.resultName, { color: colors.text }]} numberOfLines={1}>{place.name}</Text>
                                        <Text style={[styles.resultSub, { color: colors.textSecondary }]}>{place.city}, {place.state}</Text>
                                        <View style={styles.resultRating}>
                                            <Ionicons name="star" size={12} color="#F59E0B" />
                                            <Text style={[styles.ratingTxt, { color: colors.text }]}> {place.rating?.toFixed(1)}</Text>
                                            {place.tags?.[0] && <Text style={[styles.tagBadge, { color: colors.primary, backgroundColor: `${colors.primary}18` }]}>{place.tags[0]}</Text>}
                                        </View>
                                    </View>
                                    <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
                                </TouchableOpacity>
                            ))}
                        </>
                    )}

                    {/* Hotels */}
                    {results.hotels?.length > 0 && (
                        <>
                            <Text style={[styles.sectionTitle, { color: colors.text }]}>🏨 Hotels ({results.hotels.length})</Text>
                            {results.hotels.map(hotel => (
                                <TouchableOpacity
                                    key={hotel._id}
                                    style={[styles.resultCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}
                                    onPress={() => navigation.navigate('HomeTab', { screen: 'HotelDetail', params: { hotelId: hotel._id } })}
                                >
                                    <View style={[styles.resultIcon, { backgroundColor: '#3B82F620' }]}>
                                        <Text style={{ fontSize: 20 }}>🏨</Text>
                                    </View>
                                    <View style={{ flex: 1 }}>
                                        <Text style={[styles.resultName, { color: colors.text }]} numberOfLines={1}>{hotel.name}</Text>
                                        <Text style={[styles.resultSub, { color: colors.textSecondary }]}>{hotel.city} • ★ {hotel.starRating}</Text>
                                        <Text style={[styles.hotelPrice, { color: colors.primary }]}>₹{hotel.pricePerNight?.toLocaleString()}/night</Text>
                                    </View>
                                    <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
                                </TouchableOpacity>
                            ))}
                        </>
                    )}

                    {/* Restaurants */}
                    {results.restaurants?.length > 0 && (
                        <>
                            <Text style={[styles.sectionTitle, { color: colors.text }]}>🍽️ Restaurants ({results.restaurants.length})</Text>
                            {results.restaurants.map(rest => (
                                <TouchableOpacity
                                    key={rest._id}
                                    style={[styles.resultCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}
                                    onPress={() => { }}
                                >
                                    <View style={[styles.resultIcon, { backgroundColor: '#F59E0B20' }]}>
                                        <Text style={{ fontSize: 20 }}>🍽️</Text>
                                    </View>
                                    <View style={{ flex: 1 }}>
                                        <Text style={[styles.resultName, { color: colors.text }]} numberOfLines={1}>{rest.name}</Text>
                                        <Text style={[styles.resultSub, { color: colors.textSecondary }]}>{rest.city} • {rest.cuisine?.join(', ')}</Text>
                                        <Text style={[styles.hotelPrice, { color: colors.primary }]}>₹{rest.priceForTwo} for two</Text>
                                    </View>
                                    <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
                                </TouchableOpacity>
                            ))}
                        </>
                    )}

                    {/* No results */}
                    {!results.places?.length && !results.hotels?.length && !results.restaurants?.length && (
                        <View style={styles.noResults}>
                            <Text style={{ fontSize: 40 }}>🔍</Text>
                            <Text style={[styles.noResultsTitle, { color: colors.text }]}>No results found</Text>
                            <Text style={[styles.noResultsText, { color: colors.textSecondary }]}>Try searching for "Jaipur", "Goa", or "Manali"</Text>
                        </View>
                    )}
                </ScrollView>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    screen: { flex: 1 },
    header: { paddingTop: 52, paddingBottom: spacing.md, paddingHorizontal: spacing.xl, borderBottomWidth: 1 },
    title: { fontSize: fontSizes.xl, fontWeight: '800', marginBottom: spacing.md },
    searchRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.md, paddingVertical: 12, borderRadius: borderRadius.xl, borderWidth: 1, gap: spacing.sm },
    input: { flex: 1, fontSize: fontSizes.md, paddingVertical: 0 },
    filterPill: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: borderRadius.full, marginRight: spacing.sm, borderWidth: 1, marginBottom: 4 },
    filterText: { fontSize: fontSizes.sm, fontWeight: '600' },
    center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    emptyState: { alignItems: 'center', paddingHorizontal: spacing.xl, paddingTop: 40 },
    bigEmoji: { fontSize: 64, marginBottom: spacing.md },
    emptyTitle: { fontSize: fontSizes.xxl, fontWeight: '800', marginBottom: spacing.sm },
    emptySubtitle: { fontSize: fontSizes.md, textAlign: 'center', marginBottom: spacing.xxl },
    popularLabel: { fontSize: fontSizes.lg, fontWeight: '700', alignSelf: 'flex-start', marginBottom: spacing.md },
    popularGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
    popularChip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: borderRadius.full, borderWidth: 1 },
    popularText: { fontSize: fontSizes.sm, fontWeight: '600' },
    sectionTitle: { fontSize: fontSizes.lg, fontWeight: '800', marginBottom: spacing.md, marginTop: spacing.md },
    resultCard: { flexDirection: 'row', alignItems: 'center', padding: spacing.md, borderRadius: borderRadius.lg, borderWidth: 1, marginBottom: spacing.sm, gap: spacing.md },
    resultIcon: { width: 52, height: 52, borderRadius: borderRadius.lg, alignItems: 'center', justifyContent: 'center' },
    resultName: { fontSize: fontSizes.md, fontWeight: '700', marginBottom: 2 },
    resultSub: { fontSize: fontSizes.xs, marginBottom: 4 },
    resultRating: { flexDirection: 'row', alignItems: 'center' },
    ratingTxt: { fontSize: fontSizes.xs, fontWeight: '600' },
    tagBadge: { fontSize: 9, fontWeight: '700', paddingHorizontal: 8, paddingVertical: 2, borderRadius: borderRadius.full, marginLeft: 8, overflow: 'hidden' },
    hotelPrice: { fontSize: fontSizes.sm, fontWeight: '700' },
    noResults: { alignItems: 'center', paddingTop: 40, gap: 12 },
    noResultsTitle: { fontSize: fontSizes.xl, fontWeight: '800' },
    noResultsText: { fontSize: fontSizes.md, textAlign: 'center' },
});

export default SearchScreen;
