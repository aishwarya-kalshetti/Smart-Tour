import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet, FlatList, ActivityIndicator, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../../store/themeStore';
import { hotelService } from '../../services/hotelService';
import { fontSizes, spacing, borderRadius } from '../../theme/colors';

const HotelDetailScreen = ({ route, navigation }) => {
    const { hotelId } = route.params;
    const { colors } = useThemeStore();
    const [hotel, setHotel] = useState(null);
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeImg, setActiveImg] = useState(0);

    useEffect(() => {
        hotelService.getById(hotelId).then(data => {
            setHotel(data.hotel);
            setRooms(data.rooms || []);
        }).catch(() => { }).finally(() => setLoading(false));
    }, [hotelId]);

    if (loading) return <View style={[styles.loading, { backgroundColor: colors.background }]}><ActivityIndicator size="large" color={colors.primary} /></View>;
    if (!hotel) return <View style={[styles.loading, { backgroundColor: colors.background }]}><Text style={{ color: colors.text }}>Hotel not found</Text></View>;

    return (
        <View style={[styles.screen, { backgroundColor: colors.background }]}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Images */}
                <View style={styles.imgContainer}>
                    <Image source={{ uri: hotel.images?.[activeImg] || hotel.thumbnailImage }} style={styles.heroImg} />
                    <LinearGradient colors={['rgba(0,0,0,0.5)', 'transparent']} style={styles.imgGrad}>
                        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
                            <Ionicons name="arrow-back" size={22} color="#fff" />
                        </TouchableOpacity>
                    </LinearGradient>
                    {/* Star badge */}
                    <View style={[styles.starBadge, { backgroundColor: colors.primary }]}>
                        <Ionicons name="star" size={12} color="#fff" />
                        <Text style={styles.starBadgeText}> {hotel.starRating}-Star</Text>
                    </View>
                </View>

                {/* Basic Info */}
                <View style={[styles.infoSection, { backgroundColor: colors.surface }]}>
                    <Text style={[styles.hotelName, { color: colors.text }]}>{hotel.name}</Text>
                    <View style={styles.row}>
                        <Ionicons name="location-outline" size={14} color={colors.primary} />
                        <Text style={[styles.address, { color: colors.textSecondary }]}> {hotel.address || hotel.city}</Text>
                    </View>
                    <View style={styles.stats}>
                        <View style={styles.stat}>
                            <Ionicons name="star" size={16} color="#F59E0B" />
                            <Text style={[styles.statVal, { color: colors.text }]}> {hotel.rating?.toFixed(1)}</Text>
                            <Text style={[styles.statCount, { color: colors.textMuted }]}> ({hotel.reviewCount})</Text>
                        </View>
                        <View style={[styles.divVert, { backgroundColor: colors.border }]} />
                        <View style={styles.stat}>
                            <Ionicons name="time-outline" size={16} color={colors.primary} />
                            <Text style={[styles.statVal, { color: colors.text }]}> Check-in {hotel.checkInTime}</Text>
                        </View>
                    </View>
                </View>

                {/* About */}
                <View style={[styles.section, { backgroundColor: colors.surface }]}>
                    <Text style={[styles.sectionTitle, { color: colors.text }]}>About</Text>
                    <Text style={[styles.description, { color: colors.textSecondary }]}>{hotel.description}</Text>
                </View>

                {/* Amenities */}
                <View style={[styles.section, { backgroundColor: colors.surface }]}>
                    <Text style={[styles.sectionTitle, { color: colors.text }]}>Amenities</Text>
                    <View style={styles.amenitiesGrid}>
                        {(hotel.amenities || []).map((am, i) => (
                            <View key={i} style={[styles.amenity, { backgroundColor: `${colors.primary}18` }]}>
                                <Text style={styles.amenityIcon}>{['📶', '🏊', '🧖', '🍽️', '💪', '🅿️', '❄️', '🛎️'][i % 8]}</Text>
                                <Text style={[styles.amenityText, { color: colors.text }]}>{am}</Text>
                            </View>
                        ))}
                    </View>
                </View>

                {/* Rooms */}
                <View style={[styles.section, { backgroundColor: colors.surface }]}>
                    <Text style={[styles.sectionTitle, { color: colors.text }]}>Available Rooms</Text>
                    {rooms.map(room => (
                        <View key={room._id} style={[styles.roomCard, { borderColor: colors.cardBorder, backgroundColor: colors.background }]}>
                            <View style={styles.roomHeader}>
                                <View>
                                    <Text style={[styles.roomName, { color: colors.text }]}>{room.name}</Text>
                                    <Text style={[styles.roomType, { color: colors.textSecondary }]}>{room.type} • {room.bedType} bed • Max {room.maxGuests} guests</Text>
                                </View>
                                <View>
                                    <Text style={[styles.roomPrice, { color: colors.primary }]}>₹{Math.round(room.pricePerNight).toLocaleString()}</Text>
                                    <Text style={[styles.perNight, { color: colors.textMuted }]}>/night</Text>
                                </View>
                            </View>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginVertical: spacing.sm }}>
                                {(room.amenities || []).map((am, i) => (
                                    <View key={i} style={[styles.roomAm, { backgroundColor: `${colors.primary}18` }]}>
                                        <Text style={[styles.roomAmText, { color: colors.primary }]}>{am}</Text>
                                    </View>
                                ))}
                            </ScrollView>
                            <TouchableOpacity
                                style={[styles.bookBtn, { backgroundColor: colors.primary }]}
                                onPress={() => navigation.navigate('Booking', { hotel, room })}
                            >
                                <Text style={styles.bookBtnText}>Book Now</Text>
                                <Ionicons name="arrow-forward" size={16} color="#0B1D3A" />
                            </TouchableOpacity>
                        </View>
                    ))}
                </View>

                {/* Check-in/out Info */}
                <View style={[styles.section, { backgroundColor: colors.surface, marginBottom: 30 }]}>
                    <Text style={[styles.sectionTitle, { color: colors.text }]}>Policies</Text>
                    {[
                        { icon: 'log-in-outline', label: 'Check-In', value: hotel.checkInTime },
                        { icon: 'log-out-outline', label: 'Check-Out', value: hotel.checkOutTime },
                        { icon: 'shield-checkmark-outline', label: 'Cancellation', value: hotel.cancellationPolicy },
                    ].map((p, i) => (
                        <View key={i} style={[styles.policyRow, { borderBottomColor: colors.border }]}>
                            <Ionicons name={p.icon} size={18} color={colors.primary} />
                            <View style={{ marginLeft: 12 }}>
                                <Text style={[styles.policyLabel, { color: colors.textMuted }]}>{p.label}</Text>
                                <Text style={[styles.policyValue, { color: colors.text }]}>{p.value}</Text>
                            </View>
                        </View>
                    ))}
                </View>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    screen: { flex: 1 },
    loading: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    imgContainer: { height: 280, position: 'relative' },
    heroImg: { width: '100%', height: '100%', resizeMode: 'cover' },
    imgGrad: { position: 'absolute', top: 0, left: 0, right: 0, height: 100, padding: spacing.xl, paddingTop: 50 },
    backBtn: { backgroundColor: 'rgba(0,0,0,0.4)', padding: 8, borderRadius: borderRadius.full, alignSelf: 'flex-start' },
    starBadge: { position: 'absolute', bottom: 16, left: 16, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 5, borderRadius: borderRadius.full },
    starBadgeText: { color: '#fff', fontSize: fontSizes.xs, fontWeight: '700' },
    infoSection: { padding: spacing.xl, marginBottom: spacing.sm },
    hotelName: { fontSize: fontSizes.xxl, fontWeight: '900', marginBottom: spacing.sm },
    row: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md },
    address: { fontSize: fontSizes.sm, flex: 1 },
    stats: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingTop: spacing.md, borderTopWidth: 1, borderTopColor: '#E5E7EB' },
    stat: { flexDirection: 'row', alignItems: 'center' },
    statVal: { fontSize: fontSizes.sm, fontWeight: '700' },
    statCount: { fontSize: fontSizes.xs },
    divVert: { width: 1, height: 24 },
    section: { padding: spacing.xl, marginBottom: spacing.sm },
    sectionTitle: { fontSize: fontSizes.lg, fontWeight: '800', marginBottom: spacing.md },
    description: { fontSize: fontSizes.md, lineHeight: 22 },
    amenitiesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
    amenity: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 6, borderRadius: borderRadius.lg, gap: 4 },
    amenityIcon: { fontSize: 14 },
    amenityText: { fontSize: fontSizes.sm, fontWeight: '600' },
    roomCard: { borderWidth: 1, borderRadius: borderRadius.xl, padding: spacing.md, marginBottom: spacing.md },
    roomHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
    roomName: { fontSize: fontSizes.base, fontWeight: '800' },
    roomType: { fontSize: fontSizes.xs, marginTop: 2 },
    roomPrice: { fontSize: fontSizes.xl, fontWeight: '900', textAlign: 'right' },
    perNight: { fontSize: fontSizes.xs, textAlign: 'right' },
    roomAm: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: borderRadius.full, marginRight: spacing.sm },
    roomAmText: { fontSize: fontSizes.xs, fontWeight: '600' },
    bookBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 12, borderRadius: borderRadius.xl, gap: spacing.sm },
    bookBtnText: { color: '#0B1D3A', fontSize: fontSizes.base, fontWeight: '800' },
    policyRow: { flexDirection: 'row', alignItems: 'flex-start', paddingVertical: spacing.md, borderBottomWidth: 1 },
    policyLabel: { fontSize: fontSizes.xs },
    policyValue: { fontSize: fontSizes.sm, fontWeight: '600' },
});

export default HotelDetailScreen;
