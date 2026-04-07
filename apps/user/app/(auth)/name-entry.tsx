import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, StyleSheet, Text, TextInput, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppButton } from '../../components/AppButton';
import { AppHeader } from '../../components/AppHeader';
import { ScreenContainer } from '../../components/ScreenContainer';
import { useAppStore } from '../../store';
import { theme } from '../../utils/theme';
import { useTranslation } from 'react-i18next';

export default function NameEntryScreen() {
    const { t } = useTranslation();
    const router = useRouter();
    const { user, setUser } = useAppStore();
    const [name, setName] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const fadeIn = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(fadeIn, { toValue: 1, duration: 500, useNativeDriver: true }).start();
    }, [fadeIn]);

    const handleContinue = async () => {
        const trimmed = name.trim();
        if (!trimmed) {
            setError(t('nameRequired'));
            return;
        }
        if (trimmed.length < 2) {
            setError(t('nameTooShort'));
            return;
        }

        setLoading(true);
        try {
            // Save to AsyncStorage
            const existingData = await AsyncStorage.getItem('user_profile');
            const profile = existingData ? JSON.parse(existingData) : {};
            const parts = trimmed.split(' ');
            profile.firstName = parts[0] || '';
            profile.lastName = parts.slice(1).join(' ') || '';
            profile.phoneNumber = user?.phoneNumber;
            await AsyncStorage.setItem('user_profile', JSON.stringify(profile));

            // Update store
            setUser({
                ...user,
                phoneNumber: user?.phoneNumber || '',
                name: trimmed,
                completionPercentage: 50,
            });

            router.replace('/(auth)/city-select');
        } catch (e) {
            console.error('Failed to save name:', e);
            setError('Failed to save. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <AppHeader title={t('yourProfile')} showBack />
            <ScreenContainer scrollable={false} contentContainerStyle={styles.container}>
                <Animated.View style={[styles.content, { opacity: fadeIn }]}>
                    <View style={styles.iconCircle}>
                        <Ionicons name="person-outline" size={48} color={theme.colors.primary} />
                    </View>

                    <Text style={styles.title}>{t('nameEntryTitle')}</Text>
                    <Text style={styles.subtitle}>{t('nameEntrySubtitle')}</Text>

                    <TextInput
                        style={[styles.input, error ? styles.inputError : null]}
                        placeholder={t('nameEntryPlaceholder')}
                        placeholderTextColor={theme.colors.textTertiary}
                        value={name}
                        onChangeText={(text) => { setName(text); setError(''); }}
                        autoFocus
                        autoCapitalize="words"
                        returnKeyType="done"
                        onSubmitEditing={handleContinue}
                    />

                    {!!error && (
                        <View style={styles.errorRow}>
                            <Ionicons name="alert-circle" size={14} color={theme.colors.error} />
                            <Text style={styles.errorText}>{error}</Text>
                        </View>
                    )}

                    <AppButton
                        title={loading ? t('saving') : t('continueButton')}
                        onPress={handleContinue}
                        size="lg"
                        icon="arrow-forward"
                        iconPosition="right"
                        fullWidth
                        style={styles.cta}
                        disabled={loading}
                        loading={loading}
                    />
                </Animated.View>
            </ScreenContainer>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
    },
    content: {
        alignItems: 'center',
        paddingHorizontal: theme.layout.screenPadding,
    },
    iconCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: theme.colors.primaryLight,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: theme.spacing.xl,
    },
    title: {
        fontSize: theme.typography.sizes.xl,
        fontWeight: '800',
        color: theme.colors.text,
        textAlign: 'center',
        marginBottom: theme.spacing.xs,
        letterSpacing: -0.3,
    },
    subtitle: {
        fontSize: theme.typography.sizes.sm,
        color: theme.colors.textSecondary,
        textAlign: 'center',
        marginBottom: theme.spacing.xxl,
        lineHeight: 20,
    },
    input: {
        width: '100%',
        backgroundColor: theme.colors.surface,
        borderWidth: 1.5,
        borderColor: theme.colors.border,
        borderRadius: theme.borderRadius.lg,
        padding: theme.layout.cardPadding,
        fontSize: theme.typography.sizes.lg,
        fontWeight: '600',
        color: theme.colors.text,
        textAlign: 'center',
    },
    inputError: {
        borderColor: theme.colors.error,
    },
    errorRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginTop: theme.spacing.sm,
    },
    errorText: {
        fontSize: theme.typography.sizes.sm,
        color: theme.colors.error,
        fontWeight: '500',
    },
    cta: {
        marginTop: theme.layout.sectionGap,
    },
});
