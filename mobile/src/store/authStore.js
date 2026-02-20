import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { authService } from '../services/authService';

export const useAuthStore = create((set, get) => ({
    user: null,
    token: null,
    isLoading: false,
    isAuthenticated: false,
    error: null,

    login: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
            const data = await authService.login(email, password);
            await AsyncStorage.setItem('token', data.token);
            await AsyncStorage.setItem('user', JSON.stringify(data.user));
            set({ user: data.user, token: data.token, isAuthenticated: true, isLoading: false });
            return { success: true };
        } catch (err) {
            set({ error: err.message, isLoading: false });
            return { success: false, message: err.message };
        }
    },

    register: async (name, email, password, phone) => {
        set({ isLoading: true, error: null });
        try {
            const data = await authService.register(name, email, password, phone);
            await AsyncStorage.setItem('token', data.token);
            await AsyncStorage.setItem('user', JSON.stringify(data.user));
            set({ user: data.user, token: data.token, isAuthenticated: true, isLoading: false });
            return { success: true };
        } catch (err) {
            set({ error: err.message, isLoading: false });
            return { success: false, message: err.message };
        }
    },

    logout: async () => {
        await AsyncStorage.removeItem('token');
        await AsyncStorage.removeItem('user');
        set({ user: null, token: null, isAuthenticated: false });
    },

    loadUser: async () => {
        try {
            const token = await AsyncStorage.getItem('token');
            const userStr = await AsyncStorage.getItem('user');
            if (token && userStr) {
                const user = JSON.parse(userStr);
                set({ user, token, isAuthenticated: true });
            }
        } catch { }
    },

    updateUser: (updates) => {
        const updatedUser = { ...get().user, ...updates };
        set({ user: updatedUser });
        AsyncStorage.setItem('user', JSON.stringify(updatedUser));
    },

    toggleFavourite: (placeId) => {
        const user = get().user;
        if (!user) return;
        const favs = user.favourites || [];
        const isFav = favs.includes(placeId);
        const newFavs = isFav ? favs.filter(id => id !== placeId) : [...favs, placeId];
        const updatedUser = { ...user, favourites: newFavs };
        set({ user: updatedUser });
        AsyncStorage.setItem('user', JSON.stringify(updatedUser));
    },
}));
