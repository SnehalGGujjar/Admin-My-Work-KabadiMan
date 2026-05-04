import { Platform } from 'react-native';

export const theme = {
    colors: {
        // Core palette — Brand Green #25671E
        primary: '#25671E',
        primaryDark: '#1B4E16',
        primaryLight: '#E7F3E6',
        accent: '#3FAE2A',
        accentLight: '#D0EDCA',

        // Surfaces
        background: '#F8F9FA',
        surface: '#FFFFFF',
        surfaceElevated: '#FFFFFF',
        card: '#F6F6F6',

        // Text
        text: '#111111',
        textSecondary: '#666666',
        textTertiary: '#9E9E9E',
        textOnPrimary: '#FFFFFF',

        // States
        success: '#4CAF50',
        successLight: '#E8F5E9',
        warning: '#FF9800',
        warningLight: '#FFF3E0',
        error: '#F44336',
        errorLight: '#FFEBEE',
        info: '#2196F3',
        infoLight: '#E3F2FD',

        // Utility
        border: '#E0E0E0',
        borderLight: '#F0F0F0',
        divider: '#EEEEEE',
        overlay: 'rgba(0, 0, 0, 0.5)',
        white: '#FFFFFF',
        black: '#000000',
        transparent: 'transparent',

        // Tab bar
        tabBarBg: 'rgba(255, 255, 255, 0.95)',
        tabBarInactive: '#9E9E9E',

        // Scrap category accent colors
        scrapPlastic: '#2196F3',
        scrapMetal: '#FF6D00',
        scrapPaper: '#4CAF50',
        scrapEwaste: '#9C27B0',
        scrapOther: '#607D8B',
    },

    gradients: {
        primary: ['#25671E', '#3FAE2A'] as [string, string],
        primaryDark: ['#1B4E16', '#25671E'] as [string, string],
        hero: ['#1B4E16', '#25671E', '#3FAE2A'] as [string, string, string],
        accent: ['#3FAE2A', '#5DC445'] as [string, string],
        card: ['#FFFFFF', '#FAFFFE'] as [string, string],
        success: ['#4CAF50', '#81C784'] as [string, string],
        danger: ['#F44336', '#EF5350'] as [string, string],
        warm: ['#FF9800', '#FFB74D'] as [string, string],
        dark: ['#1B1B1B', '#2D2D2D'] as [string, string],
        glass: ['rgba(255,255,255,0.98)', 'rgba(255,255,255,0.92)'] as [string, string],
        tabActive: ['#25671E', '#3FAE2A'] as [string, string],
    },

    typography: {
        fontFamily: Platform.select({
            ios: { regular: 'System', medium: 'System', semiBold: 'System', bold: 'System' },
            android: { regular: 'Roboto', medium: 'Roboto', semiBold: 'Roboto', bold: 'Roboto' },
            default: { regular: 'System', medium: 'System', semiBold: 'System', bold: 'System' },
        }),
        sizes: {
            xs: 11, sm: 13, md: 15, lg: 18, xl: 22, xxl: 28, xxxl: 36, hero: 44,
        },
        variants: {
            hero: { fontSize: 44, lineHeight: 52, fontWeight: '800' as const, letterSpacing: -0.5 },
            h1: { fontSize: 28, lineHeight: 36, fontWeight: '700' as const, letterSpacing: -0.3 },
            h2: { fontSize: 22, lineHeight: 30, fontWeight: '700' as const, letterSpacing: -0.2 },
            h3: { fontSize: 18, lineHeight: 26, fontWeight: '600' as const },
            subtitle: { fontSize: 15, lineHeight: 22, fontWeight: '500' as const },
            body: { fontSize: 15, lineHeight: 24, fontWeight: '400' as const },
            bodySmall: { fontSize: 13, lineHeight: 20, fontWeight: '400' as const },
            caption: { fontSize: 11, lineHeight: 16, fontWeight: '400' as const },
            overline: { fontSize: 11, lineHeight: 16, fontWeight: '700' as const, letterSpacing: 1.2, textTransform: 'uppercase' as const },
        },
    },

    spacing: {
        xxs: 2, xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 28, xxxl: 40, xxxxl: 56,
    },

    borderRadius: {
        xs: 6, sm: 10, md: 12, lg: 16, xl: 20, xxl: 32, full: 9999,
    },

    shadows: {
        sm: Platform.select({
            ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 4 },
            android: { elevation: 2 },
            web: { boxShadow: '0 1px 4px rgba(0,0,0,0.06)' },
            default: { elevation: 2 },
        }),
        md: Platform.select({
            ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.1, shadowRadius: 8 },
            android: { elevation: 4 },
            web: { boxShadow: '0 3px 8px rgba(0,0,0,0.1)' },
            default: { elevation: 4 },
        }),
        lg: Platform.select({
            ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.15, shadowRadius: 16 },
            android: { elevation: 8 },
            web: { boxShadow: '0 6px 16px rgba(0,0,0,0.15)' },
            default: { elevation: 8 },
        }),
        glow: Platform.select({
            ios: { shadowColor: '#25671E', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 12 },
            android: { elevation: 6 },
            web: { boxShadow: '0 4px 12px rgba(37,103,30,0.3)' },
            default: { elevation: 6 },
        }),
    },

    animation: {
        fast: 150, normal: 300, slow: 500,
        spring: { damping: 15, stiffness: 150, mass: 0.5 },
        springBouncy: { damping: 10, stiffness: 200, mass: 0.4 },
        pressScale: 0.96,
    },

    layout: {
        screenPadding: 20,
        cardPadding: 16,
        sectionGap: 24,
        tabBarHeight: 70,
        tabBarMargin: 16,
    },
} as const;

export type Theme = typeof theme;
