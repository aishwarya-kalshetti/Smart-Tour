import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '../../store/authStore';
import { useThemeStore } from '../../store/themeStore';
import { fontSizes, spacing, borderRadius } from '../../theme/colors';

const RegisterScreen = ({ navigation }) => {
    const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' });
    const [showPass, setShowPass] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const { register, isLoading } = useAuthStore();
    const { colors } = useThemeStore();

    const update = (key, val) => setForm(prev => ({ ...prev, [key]: val }));

    const handleRegister = async () => {
        if (!form.name || !form.email || !form.password) return Alert.alert('Error', 'Please fill all required fields');
        if (form.password !== form.confirmPassword) return Alert.alert('Error', 'Passwords do not match');
        const result = await register(form.name, form.email, form.password, form.phone);
        if (!result.success) Alert.alert('Registration Failed', result.message);
    };

    return (
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <ScrollView style={[styles.screen, { backgroundColor: colors.background }]} contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
                <LinearGradient colors={['#0B1D3A', '#0E3460']} style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}>
                        <Ionicons name="arrow-back" size={22} color="#fff" />
                    </TouchableOpacity>
                    <View style={styles.logoRow}>
                        <Ionicons name="globe" size={32} color="#00C6AE" />
                        <Text style={styles.appName}> SmartTour</Text>
                    </View>
                    <Text style={styles.headerTitle}>Create Account ✈️</Text>
                    <Text style={styles.headerSub}>Join millions of travellers worldwide</Text>
                </LinearGradient>

                <View style={[styles.card, { backgroundColor: colors.surface }]}>

                    {/* Full Name */}
                    <Text style={[styles.label, { color: colors.textSecondary }]}>Full Name *</Text>
                    <View style={[styles.inputWrap, { backgroundColor: colors.background, borderColor: colors.border }]}>
                        <Ionicons name="person-outline" size={18} color={colors.textMuted} style={{ marginRight: 8 }} />
                        <TextInput
                            value={form.name}
                            onChangeText={(v) => update('name', v)}
                            placeholder="Your full name"
                            placeholderTextColor={colors.textMuted}
                            style={[styles.input, { color: colors.text }]}
                        />
                    </View>

                    {/* Email */}
                    <Text style={[styles.label, { color: colors.textSecondary }]}>Email Address *</Text>
                    <View style={[styles.inputWrap, { backgroundColor: colors.background, borderColor: colors.border }]}>
                        <Ionicons name="mail-outline" size={18} color={colors.textMuted} style={{ marginRight: 8 }} />
                        <TextInput
                            value={form.email}
                            onChangeText={(v) => update('email', v)}
                            placeholder="you@example.com"
                            placeholderTextColor={colors.textMuted}
                            style={[styles.input, { color: colors.text }]}
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />
                    </View>

                    {/* Phone */}
                    <Text style={[styles.label, { color: colors.textSecondary }]}>Phone Number</Text>
                    <View style={[styles.inputWrap, { backgroundColor: colors.background, borderColor: colors.border }]}>
                        <Ionicons name="call-outline" size={18} color={colors.textMuted} style={{ marginRight: 8 }} />
                        <TextInput
                            value={form.phone}
                            onChangeText={(v) => update('phone', v)}
                            placeholder="+91 XXXXX XXXXX"
                            placeholderTextColor={colors.textMuted}
                            style={[styles.input, { color: colors.text }]}
                            keyboardType="phone-pad"
                        />
                    </View>

                    {/* Password */}
                    <Text style={[styles.label, { color: colors.textSecondary }]}>Password *</Text>
                    <View style={[styles.inputWrap, { backgroundColor: colors.background, borderColor: colors.border }]}>
                        <Ionicons name="lock-closed-outline" size={18} color={colors.textMuted} style={{ marginRight: 8 }} />
                        <TextInput
                            value={form.password}
                            onChangeText={(v) => update('password', v)}
                            placeholder="Create password"
                            placeholderTextColor={colors.textMuted}
                            style={[styles.input, { color: colors.text }]}
                            secureTextEntry={!showPass}
                        />
                        <TouchableOpacity onPress={() => setShowPass(!showPass)}>
                            <Ionicons name={showPass ? 'eye-off-outline' : 'eye-outline'} size={18} color={colors.textMuted} />
                        </TouchableOpacity>
                    </View>

                    {/* Confirm Password */}
                    <Text style={[styles.label, { color: colors.textSecondary }]}>Confirm Password *</Text>
                    <View style={[styles.inputWrap, { backgroundColor: colors.background, borderColor: colors.border }]}>
                        <Ionicons name="shield-checkmark-outline" size={18} color={colors.textMuted} style={{ marginRight: 8 }} />
                        <TextInput
                            value={form.confirmPassword}
                            onChangeText={(v) => update('confirmPassword', v)}
                            placeholder="Confirm password"
                            placeholderTextColor={colors.textMuted}
                            style={[styles.input, { color: colors.text }]}
                            secureTextEntry={!showConfirm}
                        />
                        <TouchableOpacity onPress={() => setShowConfirm(!showConfirm)}>
                            <Ionicons name={showConfirm ? 'eye-off-outline' : 'eye-outline'} size={18} color={colors.textMuted} />
                        </TouchableOpacity>
                    </View>

                    <TouchableOpacity
                        style={[styles.regBtn, { backgroundColor: colors.primary, opacity: isLoading ? 0.7 : 1 }]}
                        onPress={handleRegister}
                        disabled={isLoading}
                        activeOpacity={0.85}
                    >
                        <Text style={styles.regBtnText}>{isLoading ? 'Creating Account...' : 'Create Account'}</Text>
                        {!isLoading && <Ionicons name="arrow-forward" size={18} color="#0B1D3A" />}
                    </TouchableOpacity>

                    <View style={styles.loginRow}>
                        <Text style={[styles.loginText, { color: colors.textSecondary }]}>Already have an account? </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                            <Text style={[styles.loginLink, { color: colors.primary }]}>Sign In</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    screen: { flex: 1 },
    scrollContent: { flexGrow: 1, paddingBottom: 30 },
    header: { paddingTop: 60, paddingBottom: 40, paddingHorizontal: spacing.xl },
    back: { position: 'absolute', top: 50, left: spacing.xl, padding: 6, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: borderRadius.full },
    logoRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: spacing.xl },
    appName: { color: '#fff', fontSize: fontSizes.xl, fontWeight: '800' },
    headerTitle: { color: '#fff', fontSize: fontSizes.xxl, fontWeight: '800', textAlign: 'center', marginBottom: spacing.sm },
    headerSub: { color: 'rgba(255,255,255,0.6)', fontSize: fontSizes.md, textAlign: 'center' },
    card: { margin: spacing.xl, borderRadius: borderRadius.xl, padding: spacing.xl, elevation: 4, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10 },
    label: { fontSize: fontSizes.sm, fontWeight: '600', marginBottom: spacing.sm, marginTop: spacing.md },
    inputWrap: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.md, paddingVertical: 12, borderRadius: borderRadius.lg, borderWidth: 1, marginBottom: spacing.sm },
    input: { flex: 1, fontSize: fontSizes.base },
    regBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 16, borderRadius: borderRadius.xl, gap: spacing.sm, marginTop: spacing.lg },
    regBtnText: { color: '#0B1D3A', fontSize: fontSizes.base, fontWeight: '800' },
    loginRow: { flexDirection: 'row', justifyContent: 'center', marginTop: spacing.lg },
    loginText: { fontSize: fontSizes.sm },
    loginLink: { fontSize: fontSizes.sm, fontWeight: '700' },
});

export default RegisterScreen;
