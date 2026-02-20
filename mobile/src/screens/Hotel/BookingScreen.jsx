import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../../store/themeStore';
import { useAuthStore } from '../../store/authStore';
import { bookingService } from '../../services/hotelService';
import { fontSizes, spacing, borderRadius } from '../../theme/colors';
import { LinearGradient } from 'expo-linear-gradient';

const BookingScreen = ({ route, navigation }) => {
    const { hotel, room } = route.params;
    const { colors } = useThemeStore();
    const { user } = useAuthStore();
    const [checkIn, setCheckIn] = useState(new Date(Date.now() + 86400000));
    const [checkOut, setCheckOut] = useState(new Date(Date.now() + 172800000));
    const [guests, setGuests] = useState(1);
    const [loading, setLoading] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState('Card');

    const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
    const subtotal = room?.pricePerNight * nights;
    const taxes = Math.round(subtotal * 0.12);
    const total = subtotal + taxes;

    const formatDate = (date) => date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

    const handleBook = async () => {
        if (!user) return Alert.alert('Error', 'Please login to book');
        setLoading(true);
        try {
            await bookingService.create({
                hotel: hotel._id, room: room._id,
                checkIn, checkOut, guests, totalAmount: total, paymentMethod,
            });
            Alert.alert(
                '🎉 Booking Confirmed!',
                `Your stay at ${hotel.name} has been booked!\n\nReference: ST${Date.now().toString(36).toUpperCase()}`,
                [{ text: 'View Bookings', onPress: () => navigation.navigate('ProfileTab', { screen: 'MyBookings' }) }, { text: 'OK', onPress: () => navigation.goBack() }]
            );
        } catch (err) {
            Alert.alert('Booking Failed', err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={[styles.screen, { backgroundColor: colors.background }]}>
            <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={22} color={colors.text} />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, { color: colors.text }]}>Complete Booking</Text>
                <View style={{ width: 22 }} />
            </View>

            <ScrollView contentContainerStyle={{ padding: spacing.xl, paddingBottom: 100 }}>
                {/* Hotel Summary */}
                <LinearGradient colors={['#0B1D3A', '#163B6E']} style={styles.summaryCard}>
                    <Text style={styles.summaryHotel}>{hotel.name}</Text>
                    <Text style={styles.summaryRoom}>{room?.name} • {room?.type}</Text>
                    <View style={styles.summaryRow}>
                        <Ionicons name="star" size={14} color="#F59E0B" />
                        <Text style={styles.summaryRating}> {hotel.rating?.toFixed(1)} • {hotel.starRating} Star</Text>
                    </View>
                </LinearGradient>

                {/* Dates */}
                <Text style={[styles.sectionTitle, { color: colors.text }]}>Stay Details</Text>
                <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.cardBorder }]}>
                    <View style={styles.dateRow}>
                        <View style={styles.dateBox}>
                            <Text style={[styles.dateLabel, { color: colors.textMuted }]}>CHECK-IN</Text>
                            <Text style={[styles.dateValue, { color: colors.text }]}>{formatDate(checkIn)}</Text>
                        </View>
                        <Ionicons name="arrow-forward" size={20} color={colors.primary} />
                        <View style={styles.dateBox}>
                            <Text style={[styles.dateLabel, { color: colors.textMuted }]}>CHECK-OUT</Text>
                            <Text style={[styles.dateValue, { color: colors.text }]}>{formatDate(checkOut)}</Text>
                        </View>
                    </View>
                    <View style={[styles.divHor, { backgroundColor: colors.border }]} />
                    <View style={styles.guestRow}>
                        <Text style={[styles.guestLabel, { color: colors.text }]}>Guests</Text>
                        <View style={styles.guestCounter}>
                            <TouchableOpacity onPress={() => setGuests(Math.max(1, guests - 1))} style={[styles.counterBtn, { borderColor: colors.border }]}>
                                <Ionicons name="remove" size={16} color={colors.text} />
                            </TouchableOpacity>
                            <Text style={[styles.guestNumber, { color: colors.text }]}>{guests}</Text>
                            <TouchableOpacity onPress={() => setGuests(Math.min(room?.maxGuests || 4, guests + 1))} style={[styles.counterBtn, { borderColor: colors.border }]}>
                                <Ionicons name="add" size={16} color={colors.text} />
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

                {/* Payment Method */}
                <Text style={[styles.sectionTitle, { color: colors.text }]}>Payment Method</Text>
                <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.cardBorder }]}>
                    {['Card', 'UPI', 'Net Banking', 'Cash'].map(method => (
                        <TouchableOpacity key={method} style={styles.payRow} onPress={() => setPaymentMethod(method)}>
                            <View style={[styles.radio, { borderColor: paymentMethod === method ? colors.primary : colors.border }]}>
                                {paymentMethod === method && <View style={[styles.radioInner, { backgroundColor: colors.primary }]} />}
                            </View>
                            <Text style={[styles.payLabel, { color: colors.text }]}>{method}</Text>
                            <Text style={styles.payIcon}>{['💳', '📱', '🏦', '💵'][['Card', 'UPI', 'Net Banking', 'Cash'].indexOf(method)]}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Price Breakdown */}
                <Text style={[styles.sectionTitle, { color: colors.text }]}>Price Breakdown</Text>
                <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.cardBorder }]}>
                    {[
                        { label: `₹${Math.round(room?.pricePerNight).toLocaleString()} × ${nights} nights`, value: `₹${subtotal.toLocaleString()}` },
                        { label: 'Taxes & Fees (12%)', value: `₹${taxes.toLocaleString()}` },
                    ].map((p, i) => (
                        <View key={i} style={styles.priceRow}>
                            <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>{p.label}</Text>
                            <Text style={[styles.priceValue, { color: colors.text }]}>{p.value}</Text>
                        </View>
                    ))}
                    <View style={[styles.divHor, { backgroundColor: colors.border }]} />
                    <View style={styles.priceRow}>
                        <Text style={[styles.totalLabel, { color: colors.text }]}>Total Amount</Text>
                        <Text style={[styles.totalValue, { color: colors.primary }]}>₹{total.toLocaleString()}</Text>
                    </View>
                </View>
            </ScrollView>

            {/* Book Button */}
            <View style={[styles.bottomBar, { backgroundColor: colors.surface, borderTopColor: colors.border }]}>
                <View>
                    <Text style={[styles.totalSmall, { color: colors.textSecondary }]}>Total payable</Text>
                    <Text style={[styles.totalLarge, { color: colors.text }]}>₹{total.toLocaleString()}</Text>
                </View>
                <TouchableOpacity
                    style={[styles.confirmBtn, { backgroundColor: colors.primary, opacity: loading ? 0.7 : 1 }]}
                    onPress={handleBook}
                    disabled={loading}
                >
                    <Text style={styles.confirmBtnText}>{loading ? 'Booking...' : 'Confirm Booking'}</Text>
                    {!loading && <Ionicons name="checkmark-circle" size={18} color="#0B1D3A" />}
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    screen: { flex: 1 },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 52, paddingBottom: spacing.md, paddingHorizontal: spacing.xl, borderBottomWidth: 1 },
    headerTitle: { fontSize: fontSizes.lg, fontWeight: '800' },
    summaryCard: { borderRadius: borderRadius.xl, padding: spacing.xl, marginBottom: spacing.xl },
    summaryHotel: { color: '#fff', fontSize: fontSizes.xl, fontWeight: '900', marginBottom: 4 },
    summaryRoom: { color: 'rgba(255,255,255,0.7)', fontSize: fontSizes.sm, marginBottom: 8 },
    summaryRow: { flexDirection: 'row', alignItems: 'center' },
    summaryRating: { color: 'rgba(255,255,255,0.8)', fontSize: fontSizes.sm },
    sectionTitle: { fontSize: fontSizes.lg, fontWeight: '800', marginBottom: spacing.sm, marginTop: spacing.sm },
    card: { borderRadius: borderRadius.xl, borderWidth: 1, padding: spacing.lg, marginBottom: spacing.lg },
    dateRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingBottom: spacing.lg },
    dateBox: { flex: 1, alignItems: 'center' },
    dateLabel: { fontSize: fontSizes.xs, fontWeight: '700', marginBottom: 4, letterSpacing: 1 },
    dateValue: { fontSize: fontSizes.base, fontWeight: '800' },
    divHor: { height: 1, marginVertical: spacing.md },
    guestRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    guestLabel: { fontSize: fontSizes.md, fontWeight: '600' },
    guestCounter: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    counterBtn: { width: 32, height: 32, borderRadius: 16, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
    guestNumber: { fontSize: fontSizes.xl, fontWeight: '700', minWidth: 24, textAlign: 'center' },
    payRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, gap: spacing.md },
    radio: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
    radioInner: { width: 10, height: 10, borderRadius: 5 },
    payLabel: { flex: 1, fontSize: fontSizes.md, fontWeight: '600' },
    payIcon: { fontSize: 20 },
    priceRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.sm },
    priceLabel: { fontSize: fontSizes.sm },
    priceValue: { fontSize: fontSizes.sm, fontWeight: '600' },
    totalLabel: { fontSize: fontSizes.base, fontWeight: '700' },
    totalValue: { fontSize: fontSizes.base, fontWeight: '900' },
    bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: spacing.xl, borderTopWidth: 1 },
    totalSmall: { fontSize: fontSizes.xs, marginBottom: 2 },
    totalLarge: { fontSize: fontSizes.xl, fontWeight: '900' },
    confirmBtn: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.xl, paddingVertical: 14, borderRadius: borderRadius.xl, gap: spacing.sm },
    confirmBtnText: { color: '#0B1D3A', fontSize: fontSizes.base, fontWeight: '800' },
});

export default BookingScreen;
