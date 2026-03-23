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
        background: '#FFFFFF',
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
        glass: ['rgba(255,255,255,0.95)', 'rgba(255,255,255,0.85)'] as [string, string],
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
            ios: {},
            android: { elevation: 0 },
            web: {},
            default: { elevation: 0 },
        }),
        md: Platform.select({
            ios: {},
            android: { elevation: 0 },
            web: {},
            default: { elevation: 0 },
        }),
        lg: Platform.select({
            ios: {},
            android: { elevation: 0 },
            web: {},
            default: { elevation: 0 },
        }),
        glow: Platform.select({
            web: {},
            default: { elevation: 0 },
        }),
    },

    animation: {
        fast: 150, normal: 300, slow: 500,
        spring: { damping: 15, stiffness: 150, mass: 0.5 },
        springBouncy: { damping: 10, stiffness: 200, mass: 0.4 },
    },

    layout: {
        screenPadding: 20,
        cardPadding: 16,
        sectionGap: 24,
    },
} as const;

export type Theme = typeof theme;
