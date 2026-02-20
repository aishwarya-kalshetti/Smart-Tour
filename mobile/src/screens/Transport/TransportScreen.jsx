import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, TextInput, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../../store/themeStore';
import { transportService } from '../../services/hotelService';
import { fontSizes, spacing, borderRadius } from '../../theme/colors';

const TRANSPORT_ICONS = { Cab: '🚕', Bus: '🚌', Metro: '🚇', Auto: '🛺', 'Local Taxi': '🚖', Train: '🚆' };
const TRANSPORT_COLORS = { Cab: '#F59E0B', Bus: '#3B82F6', Metro: '#8B5CF6', Auto: '#10B981', 'Local Taxi': '#EC4899', Train: '#6366F1' };

const TransportScreen = ({ route, navigation }) => {
    const { city = 'Jaipur' } = route.params || {};
    const { colors } = useThemeStore();
    const [transport, setTransport] = useState([]);
    const [loading, setLoading] = useState(true);
    const [distance, setDistance] = useState('10');
    const [estimate, setEstimate] = useState(null);
    const [estimating, setEstimating] = useState(false);

    useEffect(() => {
        transportService.getAll({ city }).then(d => setTransport(d.transport || [])).catch(() => { }).finally(() => setLoading(false));
    }, [city]);

    const calcFare = async () => {
        if (!distance) return;
        setEstimating(true);
        try {
            const d = await transportService.estimate({ distance: parseFloat(distance), type: 'Cab' });
            setEstimate(d.estimate);
        } catch { setEstimate({ estimated: parseFloat(distance) * 12 + 50 }); }
        finally { setEstimating(false); }
    };

    const grouped = transport.reduce((acc, t) => {
        if (!acc[t.type]) acc[t.type] = [];
        acc[t.type].push(t);
        return acc;
    }, {});

    return (
        <View style={[styles.screen, { backgroundColor: colors.background }]}>
            <LinearGradient colors={['#0B1D3A', '#163B6E']} style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <Ionicons name="arrow-back" size={22} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>🚗 Transport in {city}</Text>
                <Text style={styles.headerSub}>Local travel options & fare estimates</Text>
            </LinearGradient>

            <ScrollView contentContainerStyle={{ padding: spacing.xl, paddingBottom: 40 }}>
                {/* Fare Calculator */}
                <View style={[styles.calcCard, { backgroundColor: colors.surface, borderColor: colors.cardBorder }]}>
                    <Text style={[styles.calcTitle, { color: colors.text }]}>💰 Cab Fare Calculator</Text>
                    <View style={styles.calcRow}>
                        <View style={[styles.distInput, { backgroundColor: colors.background, borderColor: colors.border }]}>
                            <Ionicons name="navigate-outline" size={16} color={colors.primary} />
                            <TextInput value={distance} onChangeText={setDistance} style={[styles.input, { color: colors.text }]} keyboardType="numeric" placeholder="Distance (km)" placeholderTextColor={colors.textMuted} />
                        </View>
                        <TouchableOpacity style={[styles.calcBtn, { backgroundColor: colors.primary }]} onPress={calcFare}>
                            <Text style={styles.calcBtnText}>Estimate</Text>
                        </TouchableOpacity>
                    </View>
                    {estimating && <ActivityIndicator color={colors.primary} style={{ marginTop: 10 }} />}
                    {estimate && !estimating && (
                        <View style={[styles.estimateResult, { backgroundColor: `${colors.primary}15` }]}>
                            <Text style={styles.estimateResultEmoji}>🚕</Text>
                            <View>
                                <Text style={[styles.estimateLabel, { color: colors.textSecondary }]}>Estimated Cab Fare</Text>
                                <Text style={[styles.estimateValue, { color: colors.primary }]}>₹{Math.round(estimate.estimated)}</Text>
                                <Text style={[styles.estimateSub, { color: colors.textMuted }]}>for {distance} km • approx 20-30 mins</Text>
                            </View>
                        </View>
                    )}
                </View>

                {/* Transport Options by Type */}
                {loading ? <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 20 }} /> : Object.entries(grouped).map(([type, items]) => (
                    <View key={type} style={styles.section}>
                        <View style={styles.sectionHeader}>
                            <Text style={styles.typeIcon}>{TRANSPORT_ICONS[type] || '🚗'}</Text>
                            <Text style={[styles.typeLabel, { color: colors.text }]}>{type}</Text>
                        </View>
                        {items.map(t => (
                            <View key={t._id} style={[styles.transportCard, { backgroundColor: colors.card, borderColor: colors.cardBorder, borderLeftColor: TRANSPORT_COLORS[t.type] || colors.primary }]}>
                                <View style={{ flex: 1 }}>
                                    <Text style={[styles.tName, { color: colors.text }]}>{t.name || t.type}</Text>
                                    {t.description && <Text style={[styles.tDesc, { color: colors.textSecondary }]}>{t.description}</Text>}
                                    {t.routes?.length > 0 && <Text style={[styles.tRoutes, { color: colors.primary }]}>Routes: {t.routes.join(' • ')}</Text>}
                                    <View style={styles.tStats}>
                                        {t.baseFare > 0 && <Text style={[styles.tStat, { color: colors.text }]}>Base: ₹{t.baseFare}</Text>}
                                        {t.perKmRate > 0 && <Text style={[styles.tStat, { color: colors.text }]}>+₹{t.perKmRate}/km</Text>}
                                        {t.availability && <Text style={[styles.tStat, { color: colors.textMuted }]}>⏰ {t.availability}</Text>}
                                    </View>
                                </View>
                            </View>
                        ))}
                    </View>
                ))}

                {/* Emergency Transport */}
                <View style={[styles.emerCard, { backgroundColor: '#EF444420', borderColor: '#EF4444' }]}>
                    <Text style={styles.emerTitle}>🆘 Emergency Transport</Text>
                    <View style={styles.emerRow}>
                        <View><Text style={[styles.emerLabel, { color: colors.text }]}>Ambulance</Text><Text style={styles.emerNumber}>108</Text></View>
                        <View><Text style={[styles.emerLabel, { color: colors.text }]}>Police</Text><Text style={styles.emerNumber}>100</Text></View>
                        <View><Text style={[styles.emerLabel, { color: colors.text }]}>EMRI</Text><Text style={styles.emerNumber}>112</Text></View>
                    </View>
                </View>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    screen: { flex: 1 },
    header: { paddingTop: 52, paddingBottom: spacing.xl, paddingHorizontal: spacing.xl },
    backBtn: { marginBottom: spacing.md },
    headerTitle: { color: '#fff', fontSize: fontSizes.xl, fontWeight: '800' },
    headerSub: { color: 'rgba(255,255,255,0.6)', fontSize: fontSizes.sm, marginTop: 4 },
    calcCard: { borderRadius: borderRadius.xl, borderWidth: 1, padding: spacing.lg, marginBottom: spacing.xl },
    calcTitle: { fontSize: fontSizes.lg, fontWeight: '800', marginBottom: spacing.md },
    calcRow: { flexDirection: 'row', gap: spacing.sm, alignItems: 'center' },
    distInput: { flex: 1, flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.md, paddingVertical: 10, borderRadius: borderRadius.lg, borderWidth: 1, gap: spacing.sm },
    input: { flex: 1, fontSize: fontSizes.md },
    calcBtn: { paddingHorizontal: spacing.xl, paddingVertical: 12, borderRadius: borderRadius.lg },
    calcBtnText: { color: '#0B1D3A', fontWeight: '800', fontSize: fontSizes.sm },
    estimateResult: { flexDirection: 'row', alignItems: 'center', padding: spacing.md, borderRadius: borderRadius.lg, marginTop: spacing.md, gap: spacing.md },
    estimateResultEmoji: { fontSize: 32 },
    estimateLabel: { fontSize: fontSizes.xs },
    estimateValue: { fontSize: fontSizes.xxl, fontWeight: '900' },
    estimateSub: { fontSize: fontSizes.xs },
    section: { marginBottom: spacing.md },
    sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.sm, gap: spacing.sm },
    typeIcon: { fontSize: 20 },
    typeLabel: { fontSize: fontSizes.lg, fontWeight: '800' },
    transportCard: { borderRadius: borderRadius.xl, borderWidth: 1, borderLeftWidth: 4, padding: spacing.md, marginBottom: spacing.sm },
    tName: { fontSize: fontSizes.md, fontWeight: '700', marginBottom: 2 },
    tDesc: { fontSize: fontSizes.sm, marginBottom: 4 },
    tRoutes: { fontSize: fontSizes.xs, marginBottom: 4 },
    tStats: { flexDirection: 'row', gap: 12 },
    tStat: { fontSize: fontSizes.xs, fontWeight: '600' },
    emerCard: { borderRadius: borderRadius.xl, borderWidth: 1.5, padding: spacing.lg, marginTop: spacing.md },
    emerTitle: { fontSize: fontSizes.base, fontWeight: '800', color: '#EF4444', marginBottom: spacing.md },
    emerRow: { flexDirection: 'row', justifyContent: 'space-around' },
    emerLabel: { fontSize: fontSizes.xs, textAlign: 'center', marginBottom: 4 },
    emerNumber: { fontSize: fontSizes.xl, fontWeight: '900', color: '#EF4444', textAlign: 'center' },
});

export default TransportScreen;
