import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Auto-detect: use localhost on web browser, LAN IP on physical device
import { Platform } from 'react-native';
export const API_BASE_URL = Platform.OS === 'web'
    ? 'http://localhost:5000/api'
    : 'http://10.161.9.111:5000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 15000,
    headers: { 'Content-Type': 'application/json' },
});

// Auto-attach token to every request
api.interceptors.request.use(async (config) => {
    const token = await AsyncStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

// Handle errors globally
api.interceptors.response.use(
    (response) => response.data,
    (error) => {
        const message = error.response?.data?.message || error.message || 'Network Error';
        return Promise.reject(new Error(message));
    }
);

export default api;
