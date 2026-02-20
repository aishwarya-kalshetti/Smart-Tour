import { create } from 'zustand';
import { lightColors, darkColors } from '../theme/colors';

export const useThemeStore = create((set, get) => ({
    isDark: false,
    colors: lightColors,
    toggleTheme: () => {
        const isDark = !get().isDark;
        set({ isDark, colors: isDark ? darkColors : lightColors });
    },
    setTheme: (isDark) => set({ isDark, colors: isDark ? darkColors : lightColors }),
}));
