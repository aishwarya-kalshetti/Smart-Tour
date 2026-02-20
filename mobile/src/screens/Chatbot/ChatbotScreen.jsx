import React, { useState, useRef, useEffect } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, StyleSheet, StatusBar, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../../store/themeStore';
import { chatService } from '../../services/tripService';
import { fontSizes, spacing, borderRadius } from '../../theme/colors';

const QUICK_PROMPTS = [
    'Best 2-day plan in Shimla under ₹5000?',
    'Adventure spots near Manali',
    'Vegetarian food in Goa',
    'Weather in Kerala in December',
    'Budget travel tips for Rajasthan',
];

const ChatbotScreen = () => {
    const { colors } = useThemeStore();
    const [messages, setMessages] = useState([
        { id: '0', role: 'assistant', content: '🌟 **Hello! I\'m SmartTour AI!**\n\nI can help you plan trips, find hotels, restaurants, transport options, and answer any travel question about India!\n\nTry asking me:\n- "Best 3-day plan in Goa under ₹8000"\n- "Adventure activities in Manali"\n- "Vegetarian restaurants in Jaipur"\n- "Emergency contacts in Mumbai"' }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const flatRef = useRef(null);

    useEffect(() => {
        if (messages.length > 1) {
            setTimeout(() => flatRef.current?.scrollToEnd({ animated: true }), 100);
        }
    }, [messages]);

    const sendMessage = async (text = input) => {
        if (!text.trim()) return;
        const userMsg = { id: Date.now().toString(), role: 'user', content: text };
        const history = messages.map(m => ({ role: m.role, content: m.content }));
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setLoading(true);
        try {
            const data = await chatService.sendMessage(text, history);
            const aiMsg = { id: (Date.now() + 1).toString(), role: 'assistant', content: data.reply };
            setMessages(prev => [...prev, aiMsg]);
        } catch {
            setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), role: 'assistant', content: '⚠️ I\'m having trouble connecting. Please try again!' }]);
        } finally { setLoading(false); }
    };

    const MessageBubble = ({ msg }) => {
        const isUser = msg.role === 'user';
        return (
            <View style={[styles.bubbleRow, isUser && styles.userRow]}>
                {!isUser && (
                    <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
                        <Text style={styles.avatarText}>AI</Text>
                    </View>
                )}
                <View style={[styles.bubble, isUser ? [styles.userBubble, { backgroundColor: colors.primary }] : [styles.aiBubble, { backgroundColor: colors.card, borderColor: colors.cardBorder }]]}>
                    <Text style={[styles.bubbleText, { color: isUser ? '#fff' : colors.text }]}>{msg.content}</Text>
                </View>
            </View>
        );
    };

    return (
        <KeyboardAvoidingView style={[styles.screen, { backgroundColor: colors.background }]} behavior={Platform.OS === 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={60}>
            <StatusBar barStyle="light-content" />

            {/* Header */}
            <LinearGradient colors={['#0B1D3A', '#163B6E']} style={styles.header}>
                <View style={styles.headerLeft}>
                    <View style={[styles.onlineDot, { backgroundColor: '#22C55E' }]} />
                    <View>
                        <Text style={styles.headerName}>SmartTour AI</Text>
                        <Text style={styles.headerStatus}>• Online — Ask me anything!</Text>
                    </View>
                </View>
                <View style={[styles.aiIcon, { backgroundColor: 'rgba(0,198,174,0.2)' }]}>
                    <Ionicons name="sparkles" size={22} color="#00C6AE" />
                </View>
            </LinearGradient>

            {/* Quick Prompts */}
            {messages.length <= 1 && (
                <View style={styles.quickSection}>
                    <Text style={[styles.quickTitle, { color: colors.textSecondary }]}>✨ Try asking...</Text>
                    <FlatList
                        data={QUICK_PROMPTS}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{ paddingHorizontal: spacing.xl, gap: spacing.sm }}
                        keyExtractor={(_, i) => i.toString()}
                        renderItem={({ item }) => (
                            <TouchableOpacity onPress={() => sendMessage(item)} style={[styles.quickChip, { backgroundColor: `${colors.primary}18`, borderColor: colors.primary }]}>
                                <Text style={[styles.quickChipText, { color: colors.primary }]}>{item}</Text>
                            </TouchableOpacity>
                        )}
                    />
                </View>
            )}

            {/* Messages */}
            <FlatList
                ref={flatRef}
                data={messages}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.messageList}
                renderItem={({ item }) => <MessageBubble msg={item} />}
                ListFooterComponent={loading && (
                    <View style={[styles.bubbleRow]}>
                        <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
                            <Text style={styles.avatarText}>AI</Text>
                        </View>
                        <View style={[styles.bubble, styles.aiBubble, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
                            <ActivityIndicator size="small" color={colors.primary} />
                        </View>
                    </View>
                )}
            />

            {/* Input */}
            <View style={[styles.inputBar, { backgroundColor: colors.surface, borderTopColor: colors.border }]}>
                <View style={[styles.inputWrap, { backgroundColor: colors.background, borderColor: colors.border }]}>
                    <TextInput
                        value={input}
                        onChangeText={setInput}
                        placeholder="Ask anything about travel in India..."
                        placeholderTextColor={colors.textMuted}
                        style={[styles.input, { color: colors.text }]}
                        multiline
                        maxLength={500}
                        onSubmitEditing={() => sendMessage()}
                    />
                </View>
                <TouchableOpacity
                    onPress={() => sendMessage()}
                    disabled={!input.trim() || loading}
                    style={[styles.sendBtn, { backgroundColor: input.trim() && !loading ? colors.primary : colors.placeholder }]}
                >
                    <Ionicons name="send" size={18} color="#fff" />
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    screen: { flex: 1 },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 52, paddingBottom: spacing.md, paddingHorizontal: spacing.xl },
    headerLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    onlineDot: { width: 10, height: 10, borderRadius: 5 },
    headerName: { color: '#fff', fontSize: fontSizes.base, fontWeight: '800' },
    headerStatus: { color: 'rgba(255,255,255,0.6)', fontSize: fontSizes.xs },
    aiIcon: { width: 40, height: 40, borderRadius: borderRadius.full, alignItems: 'center', justifyContent: 'center' },
    quickSection: { paddingVertical: spacing.md },
    quickTitle: { fontSize: fontSizes.xs, fontWeight: '600', paddingHorizontal: spacing.xl, marginBottom: spacing.sm },
    quickChip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: borderRadius.full, borderWidth: 1, maxWidth: 220 },
    quickChipText: { fontSize: fontSizes.xs, fontWeight: '600' },
    messageList: { paddingHorizontal: spacing.xl, paddingTop: spacing.md, paddingBottom: spacing.xl },
    bubbleRow: { flexDirection: 'row', alignItems: 'flex-end', marginBottom: spacing.md, gap: spacing.sm },
    userRow: { justifyContent: 'flex-end' },
    avatar: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', alignSelf: 'flex-end' },
    avatarText: { color: '#fff', fontSize: fontSizes.xs, fontWeight: '800' },
    bubble: { maxWidth: '75%', paddingHorizontal: spacing.md, paddingVertical: spacing.md, borderRadius: borderRadius.xl },
    userBubble: { borderBottomRightRadius: 4 },
    aiBubble: { borderWidth: 1, borderBottomLeftRadius: 4 },
    bubbleText: { fontSize: fontSizes.sm, lineHeight: 20 },
    inputBar: { flexDirection: 'row', alignItems: 'flex-end', padding: spacing.md, borderTopWidth: 1, gap: spacing.sm },
    inputWrap: { flex: 1, borderRadius: borderRadius.xl, borderWidth: 1, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, maxHeight: 100 },
    input: { fontSize: fontSizes.md },
    sendBtn: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
});

export default ChatbotScreen;
