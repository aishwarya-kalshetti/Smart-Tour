import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, StatusBar, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '../../store/authStore';
import { useThemeStore } from '../../store/themeStore';
import { fontSizes, spacing, borderRadius } from '../../theme/colors';

const LoginScreen = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPass, setShowPass] = useState(false);
    const { login, isLoading } = useAuthStore();
    const { colors } = useThemeStore();

    const handleLogin = async () => {
        if (!email || !password) return Alert.alert('Error', 'Please fill all fields');
        const result = await login(email, password);
        if (!result.success) Alert.alert('Login Failed', result.message);
    };

    return (
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <ScrollView style={[styles.screen, { backgroundColor: colors.background }]} contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
                <StatusBar barStyle={colors === 'dark' ? 'light-content' : 'dark-content'} />

                {/* Header */}
                <LinearGradient colors={['#0B1D3A', '#0E3460']} style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}>
                        <Ionicons name="arrow-back" size={22} color="#fff" />
                    </TouchableOpacity>
                    <View style={styles.logoRow}>
                        <Ionicons name="globe" size={32} color="#00C6AE" />
                        <Text style={styles.appName}> SmartTour</Text>
                    </View>
                    <Text style={styles.headerTitle}>Welcome Back! 👋</Text>
                    <Text style={styles.headerSub}>Sign in to continue your journey</Text>
                </LinearGradient>

                {/* Form */}
                <View style={[styles.card, { backgroundColor: colors.surface }]}>
                    <Text style={[styles.label, { color: colors.textSecondary }]}>Email Address</Text>
                    <View style={[styles.inputWrap, { backgroundColor: colors.background, borderColor: colors.border }]}>
                        <Ionicons name="mail-outline" size={18} color={colors.textMuted} style={{ marginRight: 8 }} />
                        <TextInput value={email} onChangeText={setEmail} placeholder="you@example.com" placeholderTextColor={colors.textMuted} style={[styles.input, { color: colors.text }]} keyboardType="email-address" autoCapitalize="none" />
                    </View>

                    <Text style={[styles.label, { color: colors.textSecondary }]}>Password</Text>
                    <View style={[styles.inputWrap, { backgroundColor: colors.background, borderColor: colors.border }]}>
                        <Ionicons name="lock-closed-outline" size={18} color={colors.textMuted} style={{ marginRight: 8 }} />
                        <TextInput value={password} onChangeText={setPassword} placeholder="Enter your password" placeholderTextColor={colors.textMuted} style={[styles.input, { color: colors.text }]} secureTextEntry={!showPass} />
                        <TouchableOpacity onPress={() => setShowPass(!showPass)}>
                            <Ionicons name={showPass ? 'eye-off-outline' : 'eye-outline'} size={18} color={colors.textMuted} />
                        </TouchableOpacity>
                    </View>

                    <TouchableOpacity style={styles.forgotRow}>
                        <Text style={[styles.forgot, { color: colors.primary }]}>Forgot Password?</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={[styles.loginBtn, { backgroundColor: colors.primary, opacity: isLoading ? 0.7 : 1 }]} onPress={handleLogin} disabled={isLoading} activeOpacity={0.85}>
                        {isLoading ? (
                            <Text style={styles.loginBtnText}>Signing in...</Text>
                        ) : (
                            <>
                                <Text style={styles.loginBtnText}>Sign In</Text>
                                <Ionicons name="arrow-forward" size={18} color="#0B1D3A" />
                            </>
                        )}
                    </TouchableOpacity>

                    <View style={styles.dividerRow}>
                        <View style={[styles.divider, { backgroundColor: colors.border }]} />
                        <Text style={[styles.dividerText, { color: colors.textMuted }]}>or continue with</Text>
                        <View style={[styles.divider, { backgroundColor: colors.border }]} />
                    </View>

                    <TouchableOpacity style={[styles.googleBtn, { borderColor: colors.border, backgroundColor: colors.background }]}>
                        <Text style={[styles.googleText, { color: colors.text }]}>🔵 Continue with Google</Text>
                    </TouchableOpacity>

                    <View style={styles.signupRow}>
                        <Text style={[styles.signupText, { color: colors.textSecondary }]}>Don't have an account? </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                            <Text style={[styles.signupLink, { color: colors.primary }]}>Sign Up</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    screen: { flex: 1 },
    scrollContent: { flexGrow: 1 },
    header: { paddingTop: 60, paddingBottom: 40, paddingHorizontal: spacing.xl, position: 'relative' },
    back: { position: 'absolute', top: 50, left: spacing.xl, padding: 6, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: borderRadius.full },
    logoRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: spacing.xl },
    appName: { color: '#fff', fontSize: fontSizes.xl, fontWeight: '800' },
    headerTitle: { color: '#fff', fontSize: fontSizes.xxl, fontWeight: '800', textAlign: 'center', marginBottom: spacing.sm },
    headerSub: { color: 'rgba(255,255,255,0.6)', fontSize: fontSizes.md, textAlign: 'center' },
    card: { margin: spacing.xl, borderRadius: borderRadius.xl, padding: spacing.xl, elevation: 4, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10 },
    label: { fontSize: fontSizes.sm, fontWeight: '600', marginBottom: spacing.sm, marginTop: spacing.md },
    inputWrap: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.md, paddingVertical: 12, borderRadius: borderRadius.lg, borderWidth: 1, marginBottom: spacing.sm },
    input: { flex: 1, fontSize: fontSizes.base },
    forgotRow: { alignItems: 'flex-end', marginVertical: spacing.sm },
    forgot: { fontSize: fontSizes.sm, fontWeight: '600' },
    loginBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 16, borderRadius: borderRadius.xl, gap: spacing.sm, marginTop: spacing.sm },
    loginBtnText: { color: '#0B1D3A', fontSize: fontSizes.base, fontWeight: '800' },
    dividerRow: { flexDirection: 'row', alignItems: 'center', marginVertical: spacing.lg },
    divider: { flex: 1, height: 1 },
    dividerText: { marginHorizontal: spacing.md, fontSize: fontSizes.xs },
    googleBtn: { paddingVertical: 14, borderRadius: borderRadius.xl, borderWidth: 1, alignItems: 'center', marginBottom: spacing.lg },
    googleText: { fontSize: fontSizes.md, fontWeight: '600' },
    signupRow: { flexDirection: 'row', justifyContent: 'center' },
    signupText: { fontSize: fontSizes.sm },
    signupLink: { fontSize: fontSizes.sm, fontWeight: '700' },
});

export default LoginScreen;
