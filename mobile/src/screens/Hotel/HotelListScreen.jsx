import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, FlatList, TouchableOpacity, StyleSheet, StatusBar, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../../store/themeStore';
import { hotelService } from '../../services/hotelService';
import { HotelCard } from '../../components/HotelCard';
import { fontSizes, spacing, borderRadius } from '../../theme/colors';

const HotelListScreen = ({ route, navigation }) => {
    const { city = '' } = route.params || {};
    const { colors } = useThemeStore();
    const [hotels, setHotels] = useState([]);
    const [loading, setLoading] = useState(true);
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    const [sortBy, setSortBy] = useState('rating');

    useEffect(() => {
        const load = async () => {
            try {
                const data = await hotelService.getAll({ city, limit: 30 });
                setHotels(data.hotels || []);
            } catch { } finally { setLoading(false); }
        };
        load();
    }, [city]);

    const sortedHotels = [...hotels].sort((a, b) => {
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'price_low') return a.pricePerNight - b.pricePerNight;
        if (sortBy === 'price_high') return b.pricePerNight - a.pricePerNight;
        return 0;
    });

    return (
        <View style={[styles.screen, { backgroundColor: colors.background }]}>
            <StatusBar barStyle="dark-content" />
            {/* Header */}
            <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <Ionicons name="arrow-back" size={22} color={colors.text} />
                </TouchableOpacity>
                <View>
                    <Text style={[styles.headerTitle, { color: colors.text }]}>Hotels{city ? ` in ${city}` : ''}</Text>
                    <Text style={[styles.headerSub, { color: colors.textSecondary }]}>{hotels.length} properties found</Text>
                </View>
            </View>

            {/* Sort */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.sortRow}>
                {[
                    { key: 'rating', label: '⭐ Top Rated' },
                    { key: 'price_low', label: '💸 Price: Low' },
                    { key: 'price_high', label: '💎 Price: High' }
                ].map(s => (
                    <TouchableOpacity key={s.key} onPress={() => setSortBy(s.key)} style={[styles.sortBtn, { backgroundColor: sortBy === s.key ? colors.primary : colors.surface, borderColor: sortBy === s.key ? colors.primary : colors.border }]}>
                        <Text style={[styles.sortText, { color: sortBy === s.key ? '#fff' : colors.text }]}>{s.label}</Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>

            {loading ? <ActivityIndicator color={colors.primary} style={{ marginTop: 40 }} size="large" /> : (
                <FlatList
                    data={sortedHotels}
                    numColumns={2}
                    columnWrapperStyle={{ gap: spacing.md, paddingHorizontal: spacing.xl }}
                    contentContainerStyle={{ paddingVertical: spacing.md, paddingBottom: 30 }}
                    keyExtractor={item => item._id}
                    renderItem={({ item }) => (
                        <HotelCard hotel={item} onPress={() => navigation.navigate('HotelDetail', { hotelId: item._id })} style={{ flex: 1, marginRight: 0 }} />
                    )}
                    ListEmptyComponent={
                        <View style={{ alignItems: 'center', padding: 40 }}>
                            <Text style={{ fontSize: 40 }}>🏨</Text>
                            <Text style={[{ fontSize: fontSizes.lg, fontWeight: '700', color: colors.text, marginTop: 12 }]}>No hotels found</Text>
                        </View>
                    }
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    screen: { flex: 1 },
    header: { flexDirection: 'row', alignItems: 'center', paddingTop: 52, paddingBottom: spacing.md, paddingHorizontal: spacing.xl, borderBottomWidth: 1, gap: spacing.md },
    backBtn: { padding: 4 },
    headerTitle: { fontSize: fontSizes.xl, fontWeight: '800' },
    headerSub: { fontSize: fontSizes.sm },
    sortRow: { paddingHorizontal: spacing.xl, paddingVertical: spacing.md, gap: spacing.sm },
    sortBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: borderRadius.full, borderWidth: 1 },
    sortText: { fontSize: fontSizes.sm, fontWeight: '600' },
});

export default HotelListScreen;
