import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, ActivityIndicator, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../../store/themeStore';
import { restaurantService } from '../../services/hotelService';
import { fontSizes, spacing, borderRadius } from '../../theme/colors';

const RestaurantListScreen = ({ route, navigation }) => {
    const { city = '' } = route.params || {};
    const { colors } = useThemeStore();
    const [restaurants, setRestaurants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [vegOnly, setVegOnly] = useState(false);

    useEffect(() => {
        restaurantService.getAll({ city, isVegetarian: vegOnly || undefined }).then(d => setRestaurants(d.restaurants || [])).catch(() => { }).finally(() => setLoading(false));
    }, [city, vegOnly]);

    return (
        <View style={[styles.screen, { backgroundColor: colors.background }]}>
            <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={22} color={colors.text} />
                </TouchableOpacity>
                <View>
                    <Text style={[styles.headerTitle, { color: colors.text }]}>Restaurants{city ? ` in ${city}` : ''}</Text>
                    <Text style={[styles.headerSub, { color: colors.textSecondary }]}>{restaurants.length} options found</Text>
                </View>
                <TouchableOpacity onPress={() => setVegOnly(!vegOnly)} style={[styles.vegBtn, { backgroundColor: vegOnly ? '#22C55E' : colors.background, borderColor: '#22C55E' }]}>
                    <Text style={{ color: vegOnly ? '#fff' : '#22C55E', fontSize: fontSizes.xs, fontWeight: '700' }}>🌿 Veg</Text>
                </TouchableOpacity>
            </View>

            {loading ? <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 40 }} /> : (
                <ScrollView contentContainerStyle={{ padding: spacing.xl, paddingBottom: 40 }}>
                    {restaurants.length === 0 ? (
                        <View style={{ alignItems: 'center', padding: 40 }}>
                            <Text style={{ fontSize: 40 }}>🍽️</Text>
                            <Text style={[styles.emptyText, { color: colors.text }]}>No restaurants found</Text>
                        </View>
                    ) : restaurants.map(r => (
                        <View key={r._id} style={[styles.card, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
                            <Image source={{ uri: r.thumbnailImage || r.images?.[0] }} style={styles.cardImg} />
                            <View style={styles.cardContent}>
                                <View style={styles.row}>
                                    <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>{r.name}</Text>
                                    {r.isVegetarian && <View style={styles.vegBadge}><Text style={styles.vegBadgeText}>🌿</Text></View>}
                                </View>
                                <Text style={[styles.cuisine, { color: colors.textSecondary }]}>{r.cuisine?.join(' • ')}</Text>
                                <View style={styles.statsRow}>
                                    <Ionicons name="star" size={12} color="#F59E0B" />
                                    <Text style={[styles.rating, { color: colors.text }]}> {r.rating?.toFixed(1)}</Text>
                                    <View style={[styles.dot, { backgroundColor: colors.textMuted }]} />
                                    <Text style={[styles.price, { color: colors.primary }]}>₹{r.priceForTwo} for 2</Text>
                                </View>
                                {r.openingHours && (
                                    <Text style={[styles.hours, { color: colors.textMuted }]}>
                                        <Ionicons name="time-outline" size={11} /> {r.openingHours.open} - {r.openingHours.close}
                                    </Text>
                                )}
                                {r.mustTryDishes?.length > 0 && (
                                    <View style={styles.mustTry}>
                                        <Text style={[styles.mustTryLabel, { color: colors.textMuted }]}>Must try: </Text>
                                        <Text style={[styles.mustTryDishes, { color: colors.primary }]} numberOfLines={1}>{r.mustTryDishes.join(', ')}</Text>
                                    </View>
                                )}
                            </View>
                        </View>
                    ))}
                </ScrollView>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    screen: { flex: 1 },
    header: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingTop: 52, paddingBottom: spacing.md, paddingHorizontal: spacing.xl, borderBottomWidth: 1 },
    headerTitle: { fontSize: fontSizes.xl, fontWeight: '800' },
    headerSub: { fontSize: fontSizes.sm },
    vegBtn: { marginLeft: 'auto', paddingHorizontal: 12, paddingVertical: 6, borderRadius: borderRadius.full, borderWidth: 1.5 },
    emptyText: { fontSize: fontSizes.xl, fontWeight: '700', marginTop: 12 },
    card: { flexDirection: 'row', borderRadius: borderRadius.xl, overflow: 'hidden', borderWidth: 1, marginBottom: spacing.md },
    cardImg: { width: 100, height: 110, resizeMode: 'cover' },
    cardContent: { flex: 1, padding: spacing.md },
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: 2 },
    name: { flex: 1, fontSize: fontSizes.md, fontWeight: '800' },
    vegBadge: { backgroundColor: '#22C55E20', padding: 3, borderRadius: 4 },
    vegBadgeText: { fontSize: 10 },
    cuisine: { fontSize: fontSizes.xs, marginBottom: 4 },
    statsRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
    rating: { fontSize: fontSizes.xs, fontWeight: '700' },
    dot: { width: 3, height: 3, borderRadius: 2, marginHorizontal: 6 },
    price: { fontSize: fontSizes.xs, fontWeight: '700' },
    hours: { fontSize: fontSizes.xs, marginBottom: 2 },
    mustTry: { flexDirection: 'row', alignItems: 'center' },
    mustTryLabel: { fontSize: fontSizes.xs },
    mustTryDishes: { fontSize: fontSizes.xs, fontWeight: '600', flex: 1 },
});

export default RestaurantListScreen;
