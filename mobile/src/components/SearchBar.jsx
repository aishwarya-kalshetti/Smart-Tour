import React from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../store/themeStore';
import { spacing, fontSizes, borderRadius } from '../theme/colors';

export const SearchBar = ({ value, onChangeText, onSubmit, placeholder = 'Search destinations, hotels...', onFocus, style }) => {
    const { colors } = useThemeStore();
    return (
        <View style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.border }, style]}>
            <Ionicons name="search-outline" size={18} color={colors.textMuted} style={styles.icon} />
            <TextInput
                value={value}
                onChangeText={onChangeText}
                onSubmitEditing={onSubmit}
                onFocus={onFocus}
                placeholder={placeholder}
                placeholderTextColor={colors.textMuted}
                style={[styles.input, { color: colors.text }]}
                returnKeyType="search"
            />
            {value?.length > 0 && (
                <TouchableOpacity onPress={() => onChangeText('')}>
                    <Ionicons name="close-circle" size={18} color={colors.textMuted} />
                </TouchableOpacity>
            )}
        </View>
    );
};

export const CategoryBadge = ({ category, selected, onPress }) => {
    const { colors } = useThemeStore();
    return (
        <TouchableOpacity
            onPress={onPress}
            style={[styles.catBadge, { backgroundColor: selected ? colors.primary : `${colors.primary}18`, borderColor: selected ? colors.primary : 'transparent', borderWidth: 1 }]}
            activeOpacity={0.8}
        >
            <View style={styles.catContent}>
                {category.icon ? <View><TextInner style={{ fontSize: 16 }}>{category.icon}</TextInner></View> : null}
            </View>
        </TouchableOpacity>
    );
};

// Simple text helper
const TextInner = ({ style, children }) => {
    const React_ = require('react');
    const { Text } = require('react-native');
    return React_.createElement(Text, { style }, children);
};

export const RatingStars = ({ rating, size = 14, color }) => {
    const { colors } = useThemeStore();
    const starColor = color || colors.star;
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    return (
        <View style={{ flexDirection: 'row' }}>
            {[1, 2, 3, 4, 5].map(i => (
                <Ionicons
                    key={i}
                    name={i <= full ? 'star' : half && i === full + 1 ? 'star-half' : 'star-outline'}
                    size={size}
                    color={i <= full || (half && i === full + 1) ? starColor : colors.textMuted}
                />
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderRadius: borderRadius.xl, borderWidth: 1 },
    icon: { marginRight: spacing.sm },
    input: { flex: 1, fontSize: fontSizes.md, paddingVertical: 0 },
    catBadge: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: borderRadius.full, marginRight: spacing.sm },
    catContent: { flexDirection: 'row', alignItems: 'center' },
});
