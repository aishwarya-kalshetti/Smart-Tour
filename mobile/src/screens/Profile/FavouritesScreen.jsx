import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../../store/themeStore';
import { useAuthStore } from '../../store/authStore';
import { userService } from '../../services/tripService';
import { bookingService } from '../../services/hotelService';
import { tripService } from '../../services/tripService';
import { fontSizes, spacing, borderRadius } from '../../theme/colors';

export const FavouritesScreen = ({ navigation }) => {
    const { colors } = useThemeStore();
    const [favs, setFavs] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => { userService.getFavourites().then(d => setFavs(d.favourites || [])).catch(() => { }).finally(() => setLoading(false)); }, []);
    return (
        <View style={[styles.screen, { backgroundColor: colors.background }]}>
            <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
                <TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="arrow-back" size={22} color={colors.text} /></TouchableOpacity>
                <Text style={[styles.headerTitle, { color: colors.text }]}>❤️ My Favourites</Text>
                <View style={{ width: 22 }} />
            </View>
            {loading ? <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 40 }} /> : (
                <FlatList
                    data={favs}
                    contentContainerStyle={{ padding: spacing.xl }}
                    keyExtractor={item => item._id}
                    renderItem={({ item }) => (
                        <TouchableOpacity style={[styles.card, { backgroundColor: colors.card, borderColor: colors.cardBorder }]} onPress={() => navigation.navigate('HomeTab', { screen: 'PlaceDetail', params: { placeId: item._id } })}>
                            <Image source={{ uri: item.thumbnailImage || item.images?.[0] }} style={styles.cardImg} />
                            <View style={styles.cardContent}>
                                <Text style={[styles.cardName, { color: colors.text }]}>{item.name}</Text>
                                <Text style={[styles.cardSub, { color: colors.textSecondary }]}>{item.city}, {item.state}</Text>
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <Ionicons name="star" size={12} color="#F59E0B" />
                                    <Text style={[{ color: colors.text, fontSize: fontSizes.xs, fontWeight: '700' }]}> {item.rating?.toFixed(1)}</Text>
                                </View>
                            </View>
                            <Ionicons name="heart" size={20} color="#EF4444" />
                        </TouchableOpacity>
                    )}
                    ListEmptyComponent={<View style={styles.empty}><Text style={{ fontSize: 40 }}>💔</Text><Text style={[styles.emptyText, { color: colors.text }]}>No favourites yet</Text><Text style={[{ color: colors.textSecondary, fontSize: fontSizes.sm }]}>Explore places and save your favourites!</Text></View>}
                />
            )}
        </View>
    );
};

export const MyBookingsScreen = ({ navigation }) => {
    const { colors } = useThemeStore();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => { bookingService.getMyBookings().then(d => setBookings(d.bookings || [])).catch(() => { }).finally(() => setLoading(false)); }, []);
    const statusColor = { Confirmed: '#22C55E', Pending: '#F59E0B', Cancelled: '#EF4444', Completed: '#3B82F6' };
    return (
        <View style={[styles.screen, { backgroundColor: colors.background }]}>
            <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
                <TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="arrow-back" size={22} color={colors.text} /></TouchableOpacity>
                <Text style={[styles.headerTitle, { color: colors.text }]}>🏨 My Bookings</Text>
                <View style={{ width: 22 }} />
            </View>
            {loading ? <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 40 }} /> : (
                <FlatList
                    data={bookings}
                    contentContainerStyle={{ padding: spacing.xl }}
                    keyExtractor={item => item._id}
                    renderItem={({ item }) => (
                        <View style={[styles.bookingCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
                            <View style={styles.bookingHeader}>
                                <Text style={[styles.bookingHotel, { color: colors.text }]}>{item.hotel?.name}</Text>
                                <View style={[styles.statusBadge, { backgroundColor: `${statusColor[item.status]}20` }]}>
                                    <Text style={[styles.statusText, { color: statusColor[item.status] }]}>{item.status}</Text>
                                </View>
                            </View>
                            <Text style={[styles.bookingRoom, { color: colors.textSecondary }]}>{item.room?.name} • {item.room?.type}</Text>
                            <View style={styles.bookingDates}>
                                <Text style={[styles.dateLabel, { color: colors.textMuted }]}>Check-in</Text>
                                <Text style={[styles.dateValue, { color: colors.text }]}>{new Date(item.checkIn).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</Text>
                                <Ionicons name="arrow-forward" size={14} color={colors.textMuted} />
                                <Text style={[styles.dateLabel, { color: colors.textMuted }]}>Check-out</Text>
                                <Text style={[styles.dateValue, { color: colors.text }]}>{new Date(item.checkOut).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</Text>
                            </View>
                            <View style={styles.bookingFooter}>
                                <Text style={[styles.bookingRef, { color: colors.textMuted }]}>Ref: {item.bookingReference}</Text>
                                <Text style={[styles.bookingAmount, { color: colors.primary }]}>₹{item.totalAmount?.toLocaleString()}</Text>
                            </View>
                        </View>
                    )}
                    ListEmptyComponent={<View style={styles.empty}><Text style={{ fontSize: 40 }}>🏨</Text><Text style={[styles.emptyText, { color: colors.text }]}>No bookings yet</Text><Text style={[{ color: colors.textSecondary, fontSize: fontSizes.sm }]}>Start exploring hotels and book your stay!</Text></View>}
                />
            )}
        </View>
    );
};

export const MyTripsScreen = ({ navigation }) => {
    const { colors } = useThemeStore();
    const [trips, setTrips] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => { tripService.getMyTrips().then(d => setTrips(d.trips || [])).catch(() => { }).finally(() => setLoading(false)); }, []);
    return (
        <View style={[styles.screen, { backgroundColor: colors.background }]}>
            <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
                <TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="arrow-back" size={22} color={colors.text} /></TouchableOpacity>
                <Text style={[styles.headerTitle, { color: colors.text }]}>🗺️ My Trips</Text>
                <View style={{ width: 22 }} />
            </View>
            {loading ? <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 40 }} /> : (
                <FlatList
                    data={trips}
                    contentContainerStyle={{ padding: spacing.xl }}
                    keyExtractor={item => item._id}
                    renderItem={({ item }) => (
                        <TouchableOpacity style={[styles.tripCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]} onPress={() => navigation.navigate('TripDetail', { tripId: item._id })}>
                            <View style={[styles.tripIcon, { backgroundColor: `${colors.primary}20` }]}><Text style={{ fontSize: 24 }}>✈️</Text></View>
                            <View style={{ flex: 1 }}>
                                <Text style={[styles.tripTitle, { color: colors.text }]} numberOfLines={1}>{item.title}</Text>
                                <Text style={[styles.tripDest, { color: colors.textSecondary }]}>{item.destination} • {item.numberOfDays} days</Text>
                                <Text style={[styles.tripCost, { color: colors.primary }]}>Est. ₹{item.estimatedTotalCost?.toLocaleString()}</Text>
                            </View>
                            <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
                        </TouchableOpacity>
                    )}
                    ListEmptyComponent={<View style={styles.empty}><Text style={{ fontSize: 40 }}>✈️</Text><Text style={[styles.emptyText, { color: colors.text }]}>No trips yet</Text><Text style={[{ color: colors.textSecondary, fontSize: fontSizes.sm }]}>Use AI Trip Planner to create your first trip!</Text></View>}
                />
            )}
        </View>
    );
};

export const EmergencyScreen = ({ navigation }) => {
    const { colors } = useThemeStore();
    const NATIONAL = [
        { name: 'Police', number: '100', icon: '👮', color: '#3B82F6' },
        { name: 'Ambulance', number: '108', icon: '🚑', color: '#22C55E' },
        { name: 'Fire', number: '101', icon: '🚒', color: '#EF4444' },
        { name: 'EMRI', number: '112', icon: '🆘', color: '#F59E0B' },
        { name: 'Tourist Helpline', number: '1800-11-1363', icon: 'ℹ️', color: '#8B5CF6' },
        { name: 'Women Helpline', number: '1091', icon: '👩', color: '#EC4899' },
    ];
    return (
        <View style={[styles.screen, { backgroundColor: colors.background }]}>
            <View style={[styles.header, { backgroundColor: '#0B1D3A', borderBottomColor: '#EF4444' }]}>
                <TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="arrow-back" size={22} color="#fff" /></TouchableOpacity>
                <Text style={[styles.headerTitle, { color: '#fff' }]}>🆘 Emergency Contacts</Text>
                <View style={{ width: 22 }} />
            </View>
            <ScrollView contentContainerStyle={{ padding: spacing.xl }}>
                <View style={[styles.emerAlert, { backgroundColor: '#EF444420', borderColor: '#EF4444' }]}>
                    <Ionicons name="warning-outline" size={20} color="#EF4444" />
                    <Text style={[styles.emerAlertText, { color: '#EF4444' }]}>In case of emergency, call 112 (National Emergency)</Text>
                </View>
                <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>NATIONAL HELPLINES</Text>
                <View style={styles.emerGrid}>
                    {NATIONAL.map((c, i) => (
                        <TouchableOpacity key={i} style={[styles.emerCard, { backgroundColor: `${c.color}15`, borderColor: c.color }]}>
                            <Text style={{ fontSize: 28, marginBottom: 4 }}>{c.icon}</Text>
                            <Text style={[styles.emerName, { color: colors.text }]}>{c.name}</Text>
                            <Text style={[styles.emerNumber, { color: c.color }]}>{c.number}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
                <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>STAY SAFE TIPS</Text>
                {['Keep your hotel address written down', 'Purchase travel insurance', 'Share itinerary with family/friends', 'Keep local embassy number saved', 'Carry a photocopy of your ID'].map((tip, i) => (
                    <View key={i} style={styles.tipRow}>
                        <Ionicons name="shield-checkmark-outline" size={16} color={colors.primary} />
                        <Text style={[styles.tipText, { color: colors.textSecondary }]}> {tip}</Text>
                    </View>
                ))}
            </ScrollView>
        </View>
    );
};

export const SettingsScreen = ({ navigation }) => {
    const { colors, isDark, toggleTheme } = useThemeStore();
    return (
        <View style={[styles.screen, { backgroundColor: colors.background }]}>
            <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
                <TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="arrow-back" size={22} color={colors.text} /></TouchableOpacity>
                <Text style={[styles.headerTitle, { color: colors.text }]}>⚙️ Settings</Text>
                <View style={{ width: 22 }} />
            </View>
            <ScrollView contentContainerStyle={{ padding: spacing.xl }}>
                <View style={[styles.settingRow, { backgroundColor: colors.surface, borderColor: colors.cardBorder }]}>
                    <Ionicons name={isDark ? 'moon' : 'sunny'} size={22} color={colors.primary} />
                    <Text style={[styles.settingLabel, { color: colors.text }]}>{isDark ? 'Dark Mode' : 'Light Mode'}</Text>
                    <Switch value={isDark} onValueChange={toggleTheme} trackColor={{ false: colors.border, true: colors.primary }} thumbColor="#fff" />
                </View>
                {['Notifications', 'Language', 'Currency', 'About SmartTour', 'Rate App', 'Share App'].map((label, i) => (
                    <TouchableOpacity key={i} style={[styles.settingRow, { backgroundColor: colors.surface, borderColor: colors.cardBorder }]}>
                        <Ionicons name={['notifications-outline', 'language-outline', 'cash-outline', 'information-circle-outline', 'star-outline', 'share-outline'][i]} size={22} color={colors.primary} />
                        <Text style={[styles.settingLabel, { color: colors.text, flex: 1 }]}>{label}</Text>
                        <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </View>
    );
};

const ScrollView = require('react-native').ScrollView;

const styles = StyleSheet.create({
    screen: { flex: 1 },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 52, paddingBottom: spacing.md, paddingHorizontal: spacing.xl, borderBottomWidth: 1 },
    headerTitle: { fontSize: fontSizes.xl, fontWeight: '800' },
    card: { flexDirection: 'row', alignItems: 'center', padding: spacing.md, borderRadius: borderRadius.xl, borderWidth: 1, marginBottom: spacing.md, gap: spacing.md },
    cardImg: { width: 70, height: 70, borderRadius: borderRadius.lg, resizeMode: 'cover' },
    cardContent: { flex: 1 },
    cardName: { fontSize: fontSizes.md, fontWeight: '700', marginBottom: 2 },
    cardSub: { fontSize: fontSizes.xs, marginBottom: 4 },
    bookingCard: { borderRadius: borderRadius.xl, borderWidth: 1, padding: spacing.lg, marginBottom: spacing.md },
    bookingHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 },
    bookingHotel: { fontSize: fontSizes.lg, fontWeight: '800', flex: 1 },
    statusBadge: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: borderRadius.full },
    statusText: { fontSize: fontSizes.xs, fontWeight: '700' },
    bookingRoom: { fontSize: fontSizes.sm, marginBottom: spacing.sm },
    bookingDates: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.sm },
    dateLabel: { fontSize: fontSizes.xs },
    dateValue: { fontSize: fontSizes.sm, fontWeight: '600' },
    bookingFooter: { flexDirection: 'row', justifyContent: 'space-between', paddingTop: spacing.sm, borderTopWidth: 1, borderTopColor: '#E5E7EB' },
    bookingRef: { fontSize: fontSizes.xs },
    bookingAmount: { fontSize: fontSizes.lg, fontWeight: '900' },
    tripCard: { flexDirection: 'row', alignItems: 'center', padding: spacing.lg, borderRadius: borderRadius.xl, borderWidth: 1, marginBottom: spacing.md, gap: spacing.md },
    tripIcon: { width: 52, height: 52, borderRadius: borderRadius.xl, alignItems: 'center', justifyContent: 'center' },
    tripTitle: { fontSize: fontSizes.md, fontWeight: '800', marginBottom: 2 },
    tripDest: { fontSize: fontSizes.sm, marginBottom: 2 },
    tripCost: { fontSize: fontSizes.sm, fontWeight: '700' },
    empty: { alignItems: 'center', padding: 40, gap: 12 },
    emptyText: { fontSize: fontSizes.xl, fontWeight: '800' },
    emerAlert: { flexDirection: 'row', alignItems: 'center', borderRadius: borderRadius.xl, borderWidth: 1.5, padding: spacing.md, gap: spacing.sm, marginBottom: spacing.xl },
    emerAlertText: { flex: 1, fontSize: fontSizes.sm, fontWeight: '600' },
    sectionLabel: { fontSize: fontSizes.xs, fontWeight: '700', letterSpacing: 1, marginVertical: spacing.md },
    emerGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md, marginBottom: spacing.xl },
    emerCard: { flex: 1, minWidth: '28%', alignItems: 'center', padding: spacing.md, borderRadius: borderRadius.xl, borderWidth: 1.5 },
    emerName: { fontSize: fontSizes.xs, fontWeight: '700', textAlign: 'center', marginBottom: 2 },
    emerNumber: { fontSize: fontSizes.base, fontWeight: '900', textAlign: 'center' },
    tipRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.sm, gap: spacing.sm },
    tipText: { fontSize: fontSizes.md },
    settingRow: { flexDirection: 'row', alignItems: 'center', padding: spacing.lg, borderRadius: borderRadius.xl, borderWidth: 1, marginBottom: spacing.sm, gap: spacing.md },
    settingLabel: { fontSize: fontSizes.md, fontWeight: '600' },
});

export { FavouritesScreen as default };
