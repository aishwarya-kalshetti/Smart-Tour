import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../store/themeStore';
import { spacing, fontSizes, borderRadius } from '../theme/colors';

export const PlaceCard = ({ place, onPress, style, compact = false }) => {
    const { colors } = useThemeStore();
    return (
        <TouchableOpacity onPress={onPress} style={[styles.card, { backgroundColor: colors.card, borderColor: colors.cardBorder }, style]} activeOpacity={0.85}>
            <Image source={{ uri: place.thumbnailImage || place.images?.[0] || 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=400' }} style={compact ? styles.compactImage : styles.image} />
            <View style={styles.content}>
                <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>{place.name}</Text>
                <View style={styles.row}>
                    <Ionicons name="location-outline" size={12} color={colors.primary} />
                    <Text style={[styles.city, { color: colors.textSecondary }]} numberOfLines={1}> {place.city}, {place.state}</Text>
                </View>
                <View style={styles.footer}>
                    <View style={styles.ratingRow}>
                        <Ionicons name="star" size={12} color={colors.star} />
                        <Text style={[styles.rating, { color: colors.text }]}> {place.rating?.toFixed(1)}</Text>
                        {!compact && <Text style={[styles.ratingCount, { color: colors.textMuted }]}> ({place.reviewCount})</Text>}
                    </View>
                    {place.tags?.[0] && (
                        <View style={[styles.tag, { backgroundColor: `${colors.primary}20` }]}>
                            <Text style={[styles.tagText, { color: colors.primary }]}>{place.tags[0]}</Text>
                        </View>
                    )}
                </View>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: { borderRadius: borderRadius.lg, overflow: 'hidden', borderWidth: 1, marginRight: spacing.md },
    image: { width: 200, height: 130, resizeMode: 'cover' },
    compactImage: { width: 140, height: 90, resizeMode: 'cover' },
    content: { padding: spacing.sm },
    name: { fontSize: fontSizes.md, fontWeight: '700', marginBottom: 2 },
    row: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
    city: { fontSize: fontSizes.xs, flex: 1 },
    footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    ratingRow: { flexDirection: 'row', alignItems: 'center' },
    rating: { fontSize: fontSizes.xs, fontWeight: '600' },
    ratingCount: { fontSize: fontSizes.xs },
    tag: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: borderRadius.full },
    tagText: { fontSize: 9, fontWeight: '600' },
});
