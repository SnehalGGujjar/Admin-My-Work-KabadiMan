import React from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SupportedLanguage, useAppStore } from '../store';
import { theme } from '../utils/theme';

export const LanguageSelector = () => {
    const { language, setLanguage } = useAppStore();
    const { i18n, t } = useTranslation();

    const handleLanguageChange = (lang: SupportedLanguage) => {
        setLanguage(lang);
        i18n.changeLanguage(lang);
    };

    const languages: { code: SupportedLanguage; label: string }[] = [
        { code: 'en', label: 'English' },
        { code: 'kn', label: 'ಕನ್ನಡ' },
        { code: 'hi', label: 'हिंदी' },
        { code: 'mr', label: 'मराठी' },
    ];

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{t('appLanguage')}</Text>
            <View style={styles.row}>
                {languages.map((l) => (
                    <TouchableOpacity
                        key={l.code}
                        style={[styles.button, language === l.code && styles.buttonActive]}
                        onPress={() => handleLanguageChange(l.code)}
                    >
                        <Text style={[styles.text, language === l.code && styles.textActive]}>
                            {l.label}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingVertical: theme.spacing.sm,
        paddingHorizontal: theme.spacing.sm,
    },
    title: {
        fontSize: theme.typography.sizes.md,
        fontWeight: '600',
        color: theme.colors.text,
        marginBottom: theme.spacing.md,
    },
    row: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: theme.spacing.sm,
    },
    button: {
        paddingHorizontal: theme.layout.cardPadding,
        paddingVertical: theme.spacing.sm,
        borderRadius: theme.borderRadius.full,
        backgroundColor: theme.colors.background,
        borderWidth: 1.5,
        borderColor: theme.colors.border,
    },
    buttonActive: {
        backgroundColor: theme.colors.primaryLight,
        borderColor: theme.colors.primary,
    },
    text: {
        fontSize: theme.typography.sizes.sm,
        color: theme.colors.textSecondary,
        fontWeight: '500',
    },
    textActive: {
        color: theme.colors.primaryDark,
        fontWeight: '700',
    },
});
