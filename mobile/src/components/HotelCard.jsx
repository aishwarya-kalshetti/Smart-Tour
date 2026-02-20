import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../store/themeStore';
import { spacing, fontSizes, borderRadius } from '../theme/colors';

export const HotelCard = ({ hotel, onPress, style }) => {
    const { colors } = useThemeStore();
    return (
        <TouchableOpacity onPress={onPress} style={[styles.card, { backgroundColor: colors.card, borderColor: colors.cardBorder }, style]} activeOpacity={0.85}>
            <Image source={{ uri: hotel.thumbnailImage || hotel.images?.[0] }} style={styles.image} />
            <View style={[styles.badge, { backgroundColor: colors.primary }]}>
                <Text style={styles.badgeText}>★ {hotel.starRating}</Text>
            </View>
            <View style={styles.content}>
                <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>{hotel.name}</Text>
                <View style={styles.row}>
                    <Ionicons name="location-outline" size={12} color={colors.primary} />
                    <Text style={[styles.city, { color: colors.textSecondary }]} numberOfLines={1}> {hotel.city}</Text>
                </View>
                <View style={styles.footer}>
                    <View style={styles.ratingRow}>
                        <Ionicons name="star" size={12} color={colors.star} />
                        <Text style={[styles.rating, { color: colors.text }]}> {hotel.rating?.toFixed(1)}</Text>
                    </View>
                    <Text style={[styles.price, { color: colors.primary }]}>
                        ₹{hotel.pricePerNight?.toLocaleString()}<Text style={styles.perNight}>/night</Text>
                    </Text>
                </View>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: { borderRadius: borderRadius.lg, overflow: 'hidden', borderWidth: 1, width: 180, marginRight: spacing.md },
    image: { width: '100%', height: 120, resizeMode: 'cover' },
    badge: { position: 'absolute', top: 8, right: 8, paddingHorizontal: 6, paddingVertical: 2, borderRadius: borderRadius.sm },
    badgeText: { color: '#fff', fontSize: fontSizes.xs, fontWeight: '700' },
    content: { padding: spacing.sm },
    name: { fontSize: fontSizes.sm, fontWeight: '700', marginBottom: 2 },
    row: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
    city: { fontSize: fontSizes.xs, flex: 1 },
    footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    ratingRow: { flexDirection: 'row', alignItems: 'center' },
    rating: { fontSize: fontSizes.xs, fontWeight: '600' },
    price: { fontSize: fontSizes.sm, fontWeight: '800' },
    perNight: { fontSize: 9, fontWeight: '400' },
});
