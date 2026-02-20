import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeStore } from '../../store/themeStore';
import { tripService } from '../../services/tripService';
import { fontSizes, spacing, borderRadius } from '../../theme/colors';

const TripDetailScreen = ({ route, navigation }) => {
    const { tripId } = route.params;
    const { colors } = useThemeStore();
    const [trip, setTrip] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        tripService.getById(tripId).then(d => setTrip(d.trip)).catch(() => { }).finally(() => setLoading(false));
    }, [tripId]);

    if (loading) return <View style={[styles.loading, { backgroundColor: colors.background }]}><ActivityIndicator size="large" color={colors.primary} /></View>;
    if (!trip) return <View style={[styles.loading, { backgroundColor: colors.background }]}><Text style={{ color: colors.text }}>Trip not found</Text></View>;

    return (
        <View style={[styles.screen, { backgroundColor: colors.background }]}>
            <LinearGradient colors={['#0B1D3A', '#163B6E']} style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <Ionicons name="arrow-back" size={22} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{trip.title}</Text>
                <Text style={styles.headerMeta}>{trip.destination} • {trip.numberOfDays} Days</Text>
                <View style={styles.badges}>
                    <View style={styles.badge}><Text style={styles.badgeText}>💰 ₹{trip.estimatedTotalCost?.toLocaleString()} est.</Text></View>
                    <View style={styles.badge}><Text style={styles.badgeText}>{trip.travelStyle}</Text></View>
                </View>
            </LinearGradient>

            <ScrollView contentContainerStyle={{ padding: spacing.xl, paddingBottom: 40 }}>
                {/* Itinerary */}
                <Text style={[styles.sectionTitle, { color: colors.text }]}>📅 Itinerary</Text>
                {trip.itinerary?.map((day, i) => (
                    <View key={i} style={[styles.dayCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
                        <View style={[styles.dayBadge, { backgroundColor: colors.primary }]}>
                            <Text style={styles.dayBadgeText}>Day {day.day}</Text>
                        </View>
                        <Text style={[styles.dayPlaces, { color: colors.text }]}>📍 {day.placeNames?.join(' → ')}</Text>
                        <Text style={[styles.dayHotel, { color: colors.textSecondary }]}>🏨 {day.hotel}</Text>
                        <View style={styles.meals}>
                            <View style={styles.mealRow}><Text>🌅</Text><Text style={[styles.mealText, { color: colors.textSecondary }]}>{day.meals?.breakfast}</Text></View>
                            <View style={styles.mealRow}><Text>☀️</Text><Text style={[styles.mealText, { color: colors.textSecondary }]}>{day.meals?.lunch}</Text></View>
                            <View style={styles.mealRow}><Text>🌙</Text><Text style={[styles.mealText, { color: colors.textSecondary }]}>{day.meals?.dinner}</Text></View>
                        </View>
                        <View style={styles.activities}>
                            {day.activities?.map((act, j) => (
                                <View key={j} style={[styles.actBadge, { backgroundColor: `${colors.secondary}20` }]}>
                                    <Text style={[styles.actText, { color: colors.secondary }]}>{act}</Text>
                                </View>
                            ))}
                        </View>
                        {day.transport && <Text style={[styles.transport, { color: colors.textMuted }]}>🚗 Transport: {day.transport}</Text>}
                        <Text style={[styles.dayCost, { color: colors.primary }]}>~₹{day.estimatedCost?.toLocaleString()}/person</Text>
                    </View>
                ))}

                {/* Tips */}
                {trip.tips?.length > 0 && (
                    <>
                        <Text style={[styles.sectionTitle, { color: colors.text }]}>💡 Travel Tips</Text>
                        {trip.tips.map((tip, i) => (
                            <View key={i} style={styles.tipRow}>
                                <Ionicons name="bulb-outline" size={16} color={colors.primary} />
                                <Text style={[styles.tipText, { color: colors.textSecondary }]}>{tip}</Text>
                            </View>
                        ))}
                    </>
                )}

                {trip.weatherInfo && (
                    <View style={[styles.weatherBox, { backgroundColor: '#0B1D3A' }]}>
                        <Text style={styles.weatherIcon}>🌤️</Text>
                        <Text style={styles.weatherText}>{trip.weatherInfo}</Text>
                    </View>
                )}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    screen: { flex: 1 },
    loading: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    header: { paddingTop: 52, paddingBottom: spacing.xl, paddingHorizontal: spacing.xl },
    backBtn: { marginBottom: spacing.md },
    headerTitle: { color: '#fff', fontSize: fontSizes.xl, fontWeight: '900', marginBottom: 4 },
    headerMeta: { color: 'rgba(255,255,255,0.7)', fontSize: fontSizes.sm, marginBottom: spacing.md },
    badges: { flexDirection: 'row', gap: spacing.sm },
    badge: { backgroundColor: 'rgba(255,255,255,0.15)', paddingHorizontal: 12, paddingVertical: 4, borderRadius: borderRadius.full },
    badgeText: { color: '#fff', fontSize: fontSizes.xs, fontWeight: '600' },
    sectionTitle: { fontSize: fontSizes.xl, fontWeight: '800', marginBottom: spacing.md, marginTop: spacing.sm },
    dayCard: { borderRadius: borderRadius.xl, borderWidth: 1, padding: spacing.lg, marginBottom: spacing.md },
    dayBadge: { alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 3, borderRadius: borderRadius.full, marginBottom: spacing.sm },
    dayBadgeText: { color: '#fff', fontSize: fontSizes.xs, fontWeight: '700' },
    dayPlaces: { fontSize: fontSizes.md, fontWeight: '700', marginBottom: 4 },
    dayHotel: { fontSize: fontSizes.sm, marginBottom: spacing.sm },
    meals: { gap: 4, marginBottom: spacing.sm },
    mealRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    mealText: { fontSize: fontSizes.xs },
    activities: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 6 },
    actBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: borderRadius.full },
    actText: { fontSize: fontSizes.xs, fontWeight: '600' },
    transport: { fontSize: fontSizes.xs, marginBottom: 4 },
    dayCost: { fontSize: fontSizes.sm, fontWeight: '700' },
    tipRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.sm, alignItems: 'flex-start' },
    tipText: { flex: 1, fontSize: fontSizes.md, lineHeight: 22 },
    weatherBox: { flexDirection: 'row', alignItems: 'center', padding: spacing.lg, borderRadius: borderRadius.xl, gap: spacing.md, marginTop: spacing.md },
    weatherIcon: { fontSize: 28 },
    weatherText: { flex: 1, color: 'rgba(255,255,255,0.9)', fontSize: fontSizes.sm, lineHeight: 20 },
});

export default TripDetailScreen;
