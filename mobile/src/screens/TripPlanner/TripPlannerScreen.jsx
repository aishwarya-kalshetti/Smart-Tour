import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, TextInput, ActivityIndicator, Alert, FlatList } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../../store/themeStore';
import { tripService } from '../../services/tripService';
import { fontSizes, spacing, borderRadius } from '../../theme/colors';

const DESTINATIONS = ['Jaipur', 'Goa', 'Manali', 'Shimla', 'Kerala', 'Agra', 'Mumbai', 'Delhi', 'Ladakh', 'Ooty'];
const STYLES = ['Relaxing', 'Adventure', 'Family', 'Romantic', 'Budget'];
const INTERESTS = ['Heritage', 'Beaches', 'Mountains', 'Wildlife', 'Food', 'Shopping', 'Adventure Sports', 'Spirituality'];

const TripPlannerScreen = ({ navigation }) => {
    const { colors } = useThemeStore();
    const [step, setStep] = useState(1);
    const [form, setForm] = useState({ destination: '', numberOfDays: '3', budget: '10000', travelStyle: 'Relaxing', interests: [], numberOfTravellers: '2' });
    const [loading, setLoading] = useState(false);
    const [generatedTrip, setGeneratedTrip] = useState(null);

    const update = (key, val) => setForm(prev => ({ ...prev, [key]: val }));
    const toggleInterest = (i) => {
        const newInterests = form.interests.includes(i) ? form.interests.filter(x => x !== i) : [...form.interests, i];
        update('interests', newInterests);
    };

    const generateTrip = async () => {
        if (!form.destination) return Alert.alert('Select a destination first');
        setLoading(true);
        try {
            const data = await tripService.generate({
                destination: form.destination,
                numberOfDays: parseInt(form.numberOfDays),
                budget: parseFloat(form.budget),
                travelStyle: form.travelStyle,
                interests: form.interests,
                numberOfTravellers: parseInt(form.numberOfTravellers),
            });
            setGeneratedTrip(data.trip);
            setStep(3);
        } catch (err) {
            Alert.alert('Error', err.message);
        } finally { setLoading(false); }
    };

    const InputRow = ({ label, value, onChangeText, keyboardType = 'default', placeholder }) => (
        <View style={styles.inputGroup}>
            <Text style={[styles.inputLabel, { color: colors.textSecondary }]}>{label}</Text>
            <View style={[styles.inputWrap, { backgroundColor: colors.background, borderColor: colors.border }]}>
                <TextInput value={value} onChangeText={onChangeText} style={[styles.input, { color: colors.text }]} keyboardType={keyboardType} placeholder={placeholder} placeholderTextColor={colors.textMuted} />
            </View>
        </View>
    );

    return (
        <View style={[styles.screen, { backgroundColor: colors.background }]}>
            <LinearGradient colors={['#0B1D3A', '#163B6E']} style={styles.header}>
                <Text style={styles.headerTitle}>🗺️ AI Trip Planner</Text>
                <Text style={styles.headerSub}>Tell us your preferences — AI does the rest!</Text>
                {/* Progress */}
                <View style={styles.progress}>
                    {[1, 2].map(s => (
                        <View key={s} style={[styles.progressStep, { backgroundColor: step >= s ? '#00C6AE' : 'rgba(255,255,255,0.3)' }]} />
                    ))}
                </View>
            </LinearGradient>

            {step < 3 ? (
                <ScrollView contentContainerStyle={{ padding: spacing.xl, paddingBottom: 100 }}>
                    {step === 1 && (
                        <>
                            <Text style={[styles.stepTitle, { color: colors.text }]}>Step 1: Where & When?</Text>

                            <Text style={[styles.label, { color: colors.textSecondary }]}>Choose Destination</Text>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: spacing.lg }}>
                                {DESTINATIONS.map(d => (
                                    <TouchableOpacity key={d} onPress={() => update('destination', d)} style={[styles.destChip, { backgroundColor: form.destination === d ? colors.primary : `${colors.primary}18`, borderColor: form.destination === d ? colors.primary : 'transparent', borderWidth: 1 }]}>
                                        <Text style={[styles.destChipText, { color: form.destination === d ? '#fff' : colors.text }]}>{d}</Text>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>

                            <InputRow label="Or enter custom destination" value={form.destination} onChangeText={(v) => update('destination', v)} placeholder="e.g. Rishikesh, Udaipur..." />
                            <InputRow label="Number of Days" value={form.numberOfDays} onChangeText={(v) => update('numberOfDays', v)} keyboardType="numeric" placeholder="3" />
                            <InputRow label="Number of Travellers" value={form.numberOfTravellers} onChangeText={(v) => update('numberOfTravellers', v)} keyboardType="numeric" placeholder="2" />
                            <InputRow label="Total Budget (₹)" value={form.budget} onChangeText={(v) => update('budget', v)} keyboardType="numeric" placeholder="10000" />
                        </>
                    )}

                    {step === 2 && (
                        <>
                            <Text style={[styles.stepTitle, { color: colors.text }]}>Step 2: Your Style</Text>

                            <Text style={[styles.label, { color: colors.textSecondary }]}>Travel Style</Text>
                            <View style={styles.styleGrid}>
                                {STYLES.map(s => (
                                    <TouchableOpacity key={s} onPress={() => update('travelStyle', s)} style={[styles.styleChip, { backgroundColor: form.travelStyle === s ? colors.primary : colors.surface, borderColor: form.travelStyle === s ? colors.primary : colors.border }]}>
                                        <Text style={{ fontSize: 20 }}>{['😌', '🏔️', '👨‍👩‍👧', '💕', '💰'][STYLES.indexOf(s)]}</Text>
                                        <Text style={[styles.styleText, { color: form.travelStyle === s ? '#fff' : colors.text }]}>{s}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>

                            <Text style={[styles.label, { color: colors.textSecondary }]}>Interests (select all that apply)</Text>
                            <View style={styles.interestGrid}>
                                {INTERESTS.map(i => (
                                    <TouchableOpacity key={i} onPress={() => toggleInterest(i)} style={[styles.interestChip, { backgroundColor: form.interests.includes(i) ? `${colors.primary}30` : colors.background, borderColor: form.interests.includes(i) ? colors.primary : colors.border }]}>
                                        <Text style={[styles.interestText, { color: form.interests.includes(i) ? colors.primary : colors.text }]}>{i}</Text>
                                        {form.interests.includes(i) && <Ionicons name="checkmark-circle" size={14} color={colors.primary} />}
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </>
                    )}
                </ScrollView>
            ) : (
                <ScrollView contentContainerStyle={{ padding: spacing.xl, paddingBottom: 100 }}>
                    {generatedTrip && (
                        <>
                            <View style={[styles.tripHeader, { backgroundColor: colors.primary }]}>
                                <Text style={styles.tripTitle}>{generatedTrip.title}</Text>
                                <Text style={styles.tripMeta}>{generatedTrip.numberOfDays} Days • {generatedTrip.travelStyle} • ₹{generatedTrip.estimatedTotalCost?.toLocaleString()} est.</Text>
                            </View>

                            <Text style={[styles.sectionTitle, { color: colors.text }]}>📅 Day-by-Day Itinerary</Text>
                            {generatedTrip.itinerary?.map((day, i) => (
                                <View key={i} style={[styles.dayCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
                                    <View style={[styles.dayBadge, { backgroundColor: colors.primary }]}>
                                        <Text style={styles.dayBadgeText}>Day {day.day}</Text>
                                    </View>
                                    <Text style={[styles.dayHotel, { color: colors.textSecondary }]}>🏨 {day.hotel}</Text>
                                    <Text style={[styles.dayPlaces, { color: colors.text }]}>📍 {day.placeNames?.join(' → ')}</Text>
                                    <View style={styles.meals}>
                                        <Text style={[styles.mealText, { color: colors.textSecondary }]}>🌅 {day.meals?.breakfast}</Text>
                                        <Text style={[styles.mealText, { color: colors.textSecondary }]}>☀️ {day.meals?.lunch}</Text>
                                        <Text style={[styles.mealText, { color: colors.textSecondary }]}>🌙 {day.meals?.dinner}</Text>
                                    </View>
                                    {day.activities?.length > 0 && (
                                        <View style={styles.activities}>
                                            {day.activities.map((act, j) => (
                                                <View key={j} style={[styles.actBadge, { backgroundColor: `${colors.secondary}20` }]}>
                                                    <Text style={[styles.actText, { color: colors.secondary }]}>{act}</Text>
                                                </View>
                                            ))}
                                        </View>
                                    )}
                                    <Text style={[styles.dayCost, { color: colors.primary }]}>~₹{day.estimatedCost?.toLocaleString()}/person</Text>
                                </View>
                            ))}

                            {generatedTrip.tips?.length > 0 && (
                                <>
                                    <Text style={[styles.sectionTitle, { color: colors.text }]}>💡 Travel Tips</Text>
                                    {generatedTrip.tips.map((tip, i) => (
                                        <View key={i} style={styles.tipRow}>
                                            <Text style={styles.tipBullet}>→</Text>
                                            <Text style={[styles.tipText, { color: colors.textSecondary }]}>{tip}</Text>
                                        </View>
                                    ))}
                                </>
                            )}

                            <TouchableOpacity style={[styles.planBtn, { backgroundColor: colors.primary }]} onPress={() => setStep(1)}>
                                <Ionicons name="refresh" size={18} color="#0B1D3A" />
                                <Text style={styles.planBtnText}>Plan Another Trip</Text>
                            </TouchableOpacity>
                        </>
                    )}
                </ScrollView>
            )}

            {/* Bottom Buttons */}
            {step < 3 && (
                <View style={[styles.bottomBar, { backgroundColor: colors.surface, borderTopColor: colors.border }]}>
                    {step > 1 && (
                        <TouchableOpacity style={[styles.prevBtn, { borderColor: colors.border }]} onPress={() => setStep(step - 1)}>
                            <Text style={[styles.prevBtnText, { color: colors.text }]}>Back</Text>
                        </TouchableOpacity>
                    )}
                    {step === 1 ? (
                        <TouchableOpacity style={[styles.nextBtn, { backgroundColor: colors.primary, flex: 1 }]} onPress={() => { if (!form.destination) return Alert.alert('Select destination'); setStep(2); }}>
                            <Text style={styles.nextBtnText}>Next →</Text>
                        </TouchableOpacity>
                    ) : (
                        <TouchableOpacity style={[styles.nextBtn, { backgroundColor: colors.primary, flex: 1 }]} onPress={generateTrip} disabled={loading}>
                            {loading ? <ActivityIndicator color="#0B1D3A" /> : (
                                <>
                                    <Ionicons name="sparkles" size={18} color="#0B1D3A" />
                                    <Text style={styles.nextBtnText}>Generate AI Trip Plan</Text>
                                </>
                            )}
                        </TouchableOpacity>
                    )}
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    screen: { flex: 1 },
    header: { paddingTop: 52, paddingBottom: spacing.xl, paddingHorizontal: spacing.xl },
    headerTitle: { color: '#fff', fontSize: fontSizes.xxl, fontWeight: '900', marginBottom: 4 },
    headerSub: { color: 'rgba(255,255,255,0.7)', fontSize: fontSizes.sm },
    progress: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md },
    progressStep: { flex: 1, height: 4, borderRadius: 2 },
    stepTitle: { fontSize: fontSizes.xl, fontWeight: '800', marginBottom: spacing.xl },
    label: { fontSize: fontSizes.sm, fontWeight: '600', marginBottom: spacing.sm },
    inputGroup: { marginBottom: spacing.lg },
    inputLabel: { fontSize: fontSizes.sm, fontWeight: '600', marginBottom: spacing.sm },
    inputWrap: { paddingHorizontal: spacing.md, paddingVertical: 12, borderRadius: borderRadius.lg, borderWidth: 1 },
    input: { fontSize: fontSizes.md },
    destChip: { paddingHorizontal: 18, paddingVertical: 10, borderRadius: borderRadius.full, marginRight: spacing.sm },
    destChipText: { fontSize: fontSizes.sm, fontWeight: '600' },
    styleGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginBottom: spacing.xl },
    styleChip: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 10, borderRadius: borderRadius.xl, borderWidth: 1, gap: 6, minWidth: '45%' },
    styleText: { fontSize: fontSizes.sm, fontWeight: '700' },
    interestGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
    interestChip: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 8, borderRadius: borderRadius.full, borderWidth: 1, gap: 4 },
    interestText: { fontSize: fontSizes.sm, fontWeight: '600' },
    tripHeader: { borderRadius: borderRadius.xl, padding: spacing.xl, marginBottom: spacing.xl },
    tripTitle: { color: '#fff', fontSize: fontSizes.xl, fontWeight: '900', marginBottom: 4 },
    tripMeta: { color: 'rgba(255,255,255,0.8)', fontSize: fontSizes.sm },
    sectionTitle: { fontSize: fontSizes.lg, fontWeight: '800', marginBottom: spacing.md, marginTop: spacing.sm },
    dayCard: { borderRadius: borderRadius.xl, borderWidth: 1, padding: spacing.lg, marginBottom: spacing.md },
    dayBadge: { alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 4, borderRadius: borderRadius.full, marginBottom: spacing.sm },
    dayBadgeText: { color: '#fff', fontSize: fontSizes.xs, fontWeight: '700' },
    dayHotel: { fontSize: fontSizes.sm, marginBottom: 4 },
    dayPlaces: { fontSize: fontSizes.md, fontWeight: '700', marginBottom: spacing.sm },
    meals: { marginBottom: spacing.sm, gap: 2 },
    mealText: { fontSize: fontSizes.xs },
    activities: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginBottom: spacing.sm },
    actBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: borderRadius.full },
    actText: { fontSize: fontSizes.xs, fontWeight: '600' },
    dayCost: { fontSize: fontSizes.sm, fontWeight: '700' },
    tipRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.sm },
    tipBullet: { color: '#00C6AE', fontWeight: '800', fontSize: fontSizes.base },
    tipText: { flex: 1, fontSize: fontSizes.md, lineHeight: 22 },
    planBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 16, borderRadius: borderRadius.xl, gap: spacing.sm, marginTop: spacing.xl },
    planBtnText: { color: '#0B1D3A', fontSize: fontSizes.base, fontWeight: '800' },
    bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', gap: spacing.md, padding: spacing.xl, borderTopWidth: 1 },
    prevBtn: { paddingHorizontal: spacing.xl, paddingVertical: 14, borderRadius: borderRadius.xl, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
    prevBtnText: { fontSize: fontSizes.base, fontWeight: '700' },
    nextBtn: { flexDirection: 'row', paddingVertical: 14, borderRadius: borderRadius.xl, alignItems: 'center', justifyContent: 'center', gap: 8 },
    nextBtnText: { color: '#0B1D3A', fontSize: fontSizes.base, fontWeight: '800' },
});

export default TripPlannerScreen;
