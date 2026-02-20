import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert, Switch, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeStore } from '../../store/themeStore';
import { useAuthStore } from '../../store/authStore';
import { fontSizes, spacing, borderRadius } from '../../theme/colors';

const ProfileScreen = ({ navigation }) => {
    const { colors, isDark, toggleTheme } = useThemeStore();
    const { user, logout } = useAuthStore();

    const menuItems = [
        { icon: 'heart-outline', label: 'My Favourites', screen: 'Favourites', badge: user?.favourites?.length },
        { icon: 'bed-outline', label: 'My Bookings', screen: 'MyBookings' },
        { icon: 'map-outline', label: 'My Trips', screen: 'MyTrips' },
    ];

    const supportItems = [
        { icon: 'warning-outline', label: 'Emergency Contacts', screen: 'Emergency', color: '#EF4444' },
        { icon: 'settings-outline', label: 'Settings', screen: 'Settings' },
        { icon: 'help-circle-outline', label: 'Help & Support', screen: null },
        { icon: 'shield-checkmark-outline', label: 'Privacy Policy', screen: null },
    ];

    const MenuItem = ({ item }) => (
        <TouchableOpacity
            style={[styles.menuItem, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}
            onPress={() => item.screen && navigation.navigate(item.screen)}
            activeOpacity={0.8}
        >
            <View style={[styles.menuIcon, { backgroundColor: `${item.color || colors.primary}20` }]}>
                <Ionicons name={item.icon} size={20} color={item.color || colors.primary} />
            </View>
            <Text style={[styles.menuLabel, { color: colors.text }]}>{item.label}</Text>
            <View style={styles.menuRight}>
                {item.badge > 0 && (
                    <View style={[styles.badge, { backgroundColor: colors.primary }]}>
                        <Text style={styles.badgeText}>{item.badge}</Text>
                    </View>
                )}
                <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={[styles.screen, { backgroundColor: colors.background }]}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 80 }}>
                {/* Header */}
                <LinearGradient colors={['#0B1D3A', '#163B6E']} style={styles.header}>
                    <View style={styles.avatarContainer}>
                        <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
                            <Text style={styles.avatarText}>{user?.name?.charAt(0)?.toUpperCase() || 'U'}</Text>
                        </View>
                    </View>
                    <Text style={styles.userName}>{user?.name || 'Traveller'}</Text>
                    <Text style={styles.userEmail}>{user?.email}</Text>
                    <View style={styles.statsRow}>
                        <View style={styles.stat}>
                            <Text style={styles.statValue}>{user?.favourites?.length || 0}</Text>
                            <Text style={styles.statLabel}>Saved</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.stat}>
                            <Text style={styles.statValue}>12</Text>
                            <Text style={styles.statLabel}>Places</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.stat}>
                            <Text style={styles.statValue}>4</Text>
                            <Text style={styles.statLabel}>Trips</Text>
                        </View>
                    </View>
                </LinearGradient>

                {/* Dark Mode Toggle */}
                <View style={[styles.themeCard, { backgroundColor: colors.surface, borderColor: colors.cardBorder }]}>
                    <View style={styles.themeLeft}>
                        <Ionicons name={isDark ? 'moon' : 'sunny'} size={22} color={colors.primary} />
                        <View>
                            <Text style={[styles.themeTitle, { color: colors.text }]}>{isDark ? 'Dark Mode' : 'Light Mode'}</Text>
                            <Text style={[styles.themeSub, { color: colors.textSecondary }]}>Tap to switch theme</Text>
                        </View>
                    </View>
                    <Switch
                        value={isDark}
                        onValueChange={toggleTheme}
                        trackColor={{ false: colors.border, true: colors.primary }}
                        thumbColor="#fff"
                    />
                </View>

                {/* Menu Items */}
                <View style={styles.section}>
                    <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>MY ACTIVITY</Text>
                    {menuItems.map((item, i) => <MenuItem key={i} item={item} />)}
                </View>

                <View style={styles.section}>
                    <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>SUPPORT & MORE</Text>
                    {supportItems.map((item, i) => <MenuItem key={i} item={item} />)}
                </View>

                {/* Logout */}
                <TouchableOpacity
                    style={[styles.logoutBtn, { borderColor: '#EF4444' }]}
                    onPress={() => Alert.alert('Logout', 'Are you sure?', [
                        { text: 'Cancel' },
                        { text: 'Logout', style: 'destructive', onPress: logout }
                    ])}
                    activeOpacity={0.8}
                >
                    <Ionicons name="log-out-outline" size={20} color="#EF4444" />
                    <Text style={[styles.logoutText, { color: '#EF4444' }]}>Logout</Text>
                </TouchableOpacity>

                <Text style={[styles.version, { color: colors.textMuted }]}>SmartTour v1.0.0 • Made with ❤️ for India</Text>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    screen: { flex: 1 },
    header: { paddingTop: 52, paddingBottom: spacing.xxl, alignItems: 'center', paddingHorizontal: spacing.xl },
    avatarContainer: { marginBottom: spacing.md },
    avatar: { width: 80, height: 80, borderRadius: 40, alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: 'rgba(255,255,255,0.3)' },
    avatarText: { color: '#fff', fontSize: fontSizes.xxxl, fontWeight: '900' },
    userName: { color: '#fff', fontSize: fontSizes.xl, fontWeight: '800', marginBottom: 4 },
    userEmail: { color: 'rgba(255,255,255,0.6)', fontSize: fontSizes.sm, marginBottom: spacing.lg },
    statsRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: borderRadius.xl, paddingVertical: spacing.md, paddingHorizontal: spacing.xl, gap: spacing.xl },
    stat: { alignItems: 'center' },
    statValue: { color: '#fff', fontSize: fontSizes.xl, fontWeight: '900' },
    statLabel: { color: 'rgba(255,255,255,0.6)', fontSize: fontSizes.xs },
    statDivider: { width: 1, height: 30, backgroundColor: 'rgba(255,255,255,0.2)' },
    themeCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', margin: spacing.xl, borderRadius: borderRadius.xl, padding: spacing.lg, borderWidth: 1 },
    themeLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    themeTitle: { fontSize: fontSizes.base, fontWeight: '700' },
    themeSub: { fontSize: fontSizes.xs },
    section: { paddingHorizontal: spacing.xl, marginBottom: spacing.lg },
    sectionLabel: { fontSize: fontSizes.xs, fontWeight: '700', letterSpacing: 1, marginBottom: spacing.sm },
    menuItem: { flexDirection: 'row', alignItems: 'center', padding: spacing.md, borderRadius: borderRadius.xl, borderWidth: 1, marginBottom: spacing.sm, gap: spacing.md },
    menuIcon: { width: 38, height: 38, borderRadius: borderRadius.lg, alignItems: 'center', justifyContent: 'center' },
    menuLabel: { flex: 1, fontSize: fontSizes.md, fontWeight: '600' },
    menuRight: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    badge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: borderRadius.full },
    badgeText: { color: '#fff', fontSize: fontSizes.xs, fontWeight: '700' },
    logoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginHorizontal: spacing.xl, paddingVertical: 14, borderRadius: borderRadius.xl, borderWidth: 1.5, gap: spacing.sm, marginBottom: spacing.md },
    logoutText: { fontSize: fontSizes.base, fontWeight: '700' },
    version: { textAlign: 'center', fontSize: fontSizes.xs, marginBottom: spacing.xl },
});

export default ProfileScreen;
