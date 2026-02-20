import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions, StatusBar, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../../store/themeStore';
import { useAuthStore } from '../../store/authStore';
import { fontSizes, spacing, borderRadius } from '../../theme/colors';

const { width, height } = Dimensions.get('window');

const SplashScreen = ({ navigation }) => {
    const { colors } = useThemeStore();
    const { isAuthenticated } = useAuthStore();
    const logoAnim = useRef(new Animated.Value(0)).current;
    const textAnim = useRef(new Animated.Value(0)).current;
    const btnAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.sequence([
            Animated.timing(logoAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
            Animated.timing(textAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
            Animated.timing(btnAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
        ]).start();
    }, []);

    return (
        <LinearGradient colors={['#0B1D3A', '#0E3460', '#00C6AE']} style={styles.container} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
            <StatusBar barStyle="light-content" />

            {/* Decorative circles */}
            <View style={[styles.circle, styles.circle1]} />
            <View style={[styles.circle, styles.circle2]} />

            <Animated.View style={[styles.logoContainer, { opacity: logoAnim, transform: [{ translateY: logoAnim.interpolate({ inputRange: [0, 1], outputRange: [40, 0] }) }] }]}>
                <View style={styles.logoIcon}>
                    <Ionicons name="globe" size={56} color="#fff" />
                </View>
                <Text style={styles.appName}>SmartTour</Text>
                <View style={styles.aiTag}>
                    <Ionicons name="sparkles" size={12} color="#00C6AE" />
                    <Text style={styles.aiTagText}> AI Powered</Text>
                </View>
            </Animated.View>

            <Animated.View style={[styles.centerText, { opacity: textAnim }]}>
                <Text style={styles.tagline}>Your Intelligent Travel Companion</Text>
                <Text style={styles.subtitle}>Discover · Plan · Explore</Text>
            </Animated.View>

            <Animated.View style={[styles.btnContainer, { opacity: btnAnim, transform: [{ translateY: btnAnim.interpolate({ inputRange: [0, 1], outputRange: [30, 0] }) }] }]}>
                <TouchableOpacity style={styles.primaryBtn} onPress={() => navigation.navigate('Login')} activeOpacity={0.85}>
                    <Text style={styles.primaryBtnText}>Get Started</Text>
                    <Ionicons name="arrow-forward" size={18} color="#0B1D3A" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.secondaryBtn} onPress={() => navigation.navigate('Register')} activeOpacity={0.85}>
                    <Text style={styles.secondaryBtnText}>Create Account</Text>
                </TouchableOpacity>
            </Animated.View>

            <Text style={styles.footer}>Explore the world, smarter 🌍</Text>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing.xxl },
    circle: { position: 'absolute', borderRadius: 999, borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)' },
    circle1: { width: 300, height: 300, top: -60, right: -80, backgroundColor: 'rgba(255,255,255,0.04)' },
    circle2: { width: 200, height: 200, bottom: 40, left: -60, backgroundColor: 'rgba(0,198,174,0.08)' },
    logoContainer: { alignItems: 'center', marginBottom: spacing.xxxl },
    logoIcon: { width: 100, height: 100, borderRadius: 28, backgroundColor: 'rgba(255,255,255,0.15)', alignItems: 'center', justifyContent: 'center', marginBottom: spacing.lg, borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)' },
    appName: { fontSize: fontSizes.display, fontWeight: '900', color: '#FFFFFF', letterSpacing: 2 },
    aiTag: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(0,198,174,0.2)', paddingHorizontal: 12, paddingVertical: 4, borderRadius: borderRadius.full, marginTop: spacing.sm },
    aiTagText: { color: '#00C6AE', fontSize: fontSizes.xs, fontWeight: '700' },
    centerText: { alignItems: 'center', marginBottom: spacing.xxxl * 2 },
    tagline: { color: 'rgba(255,255,255,0.9)', fontSize: fontSizes.lg, fontWeight: '500', textAlign: 'center' },
    subtitle: { color: 'rgba(255,255,255,0.5)', fontSize: fontSizes.md, marginTop: spacing.sm, letterSpacing: 3 },
    btnContainer: { width: '100%', gap: spacing.md },
    primaryBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#00C6AE', paddingVertical: 16, borderRadius: borderRadius.xl, gap: spacing.sm },
    primaryBtnText: { color: '#0B1D3A', fontSize: fontSizes.base, fontWeight: '800' },
    secondaryBtn: { alignItems: 'center', paddingVertical: 14, borderRadius: borderRadius.xl, borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.3)' },
    secondaryBtnText: { color: '#fff', fontSize: fontSizes.base, fontWeight: '600' },
    footer: { position: 'absolute', bottom: 30, color: 'rgba(255,255,255,0.4)', fontSize: fontSizes.xs },
});

export default SplashScreen;
