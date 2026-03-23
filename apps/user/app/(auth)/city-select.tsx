import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { AppButton } from '../../components/AppButton';
import { ScreenContainer } from '../../components/ScreenContainer';
import { useAppStore } from '../../store';
import { theme } from '../../utils/theme';

const CITIES = [
    { name: 'Belagavi', icon: '🏙️', status: 'active' },
    { name: 'Kolhapur', icon: '🌄', status: 'active' },
    { name: 'Dharwad', icon: '🌿', status: 'active' },
    { name: 'Bangalore', icon: '🏢', status: 'active' },
    { name: 'Pune', icon: '🏞️', status: 'coming_soon' },
    { name: 'Mumbai', icon: '🌊', status: 'coming_soon' },
];

export default function CitySelectScreen() {
    const router = useRouter();
    const { selectedCity, setSelectedCity, completeOnboarding } = useAppStore();
    const fadeIn = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(fadeIn, { toValue: 1, duration: 400, useNativeDriver: true }).start();
    }, [fadeIn]);

    const handleContinue = () => {
        if (selectedCity) {
            completeOnboarding();
            // @ts-ignore
            router.replace('/(tabs)/home');
        }
    };

    return (
        <ScreenContainer contentContainerStyle={styles.container}>
            <Animated.View style={{ opacity: fadeIn }}>
                <View style={styles.header}>
                    <Ionicons name="location" size={28} color={theme.colors.primary} />
                    <Text style={styles.title}>Select your city</Text>
                    <Text style={styles.subtitle}>Choose the city where you want scrap pickup service.</Text>
                </View>

                {CITIES.map((city) => {
                    const isActive = city.status === 'active';
                    const isSelected = selectedCity === city.name;
                    return (
                        <TouchableOpacity
                            key={city.name}
                            style={[
                                styles.card,
                                isSelected && styles.cardSelected,
                                !isActive && styles.cardDisabled,
                            ]}
                            onPress={() => isActive && setSelectedCity(city.name)}
                            disabled={!isActive}
                            activeOpacity={0.8}
                        >
                            <Text style={styles.emoji}>{city.icon}</Text>
                            <Text style={[styles.cityName, isSelected && styles.citySelected]}>
                                {city.name}
                            </Text>
                            {!isActive && (
                                <View style={styles.comingSoon}>
                                    <Text style={styles.comingSoonText}>Coming Soon</Text>
                                </View>
                            )}
                            {isSelected && (
                                <View style={styles.checkCircle}>
                                    <Ionicons name="checkmark" size={14} color={theme.colors.white} />
                                </View>
                            )}
                        </TouchableOpacity>
                    );
                })}

                <AppButton
                    title="Continue"
                    onPress={handleContinue}
                    disabled={!selectedCity}
                    size="lg"
                    icon="arrow-forward"
                    iconPosition="right"
                    fullWidth
                    style={styles.cta}
                />
            </Animated.View>
        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingVertical: theme.spacing.xxxl,
    },
    header: {
        alignItems: 'center',
        marginBottom: theme.layout.sectionGap,
    },
    title: {
        fontSize: theme.typography.sizes.xl,
        fontWeight: '800',
        color: theme.colors.text,
        marginTop: theme.spacing.md,
        letterSpacing: -0.3,
    },
    subtitle: {
        fontSize: theme.typography.sizes.sm,
        color: theme.colors.textSecondary,
        marginTop: theme.spacing.xs,
        textAlign: 'center',
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.lg,
        padding: theme.layout.cardPadding,
        marginBottom: theme.spacing.sm,
        borderWidth: 1.5,
        borderColor: theme.colors.border,
        ...(theme.shadows.sm as any),
    },
    cardSelected: {
        borderColor: theme.colors.primary,
        backgroundColor: theme.colors.primaryLight,
    },
    cardDisabled: {
        opacity: 0.5,
    },
    emoji: {
        fontSize: 24,
        marginRight: theme.spacing.md,
    },
    cityName: {
        flex: 1,
        fontSize: theme.typography.sizes.md,
        fontWeight: '600',
        color: theme.colors.text,
    },
    citySelected: {
        color: theme.colors.primaryDark,
        fontWeight: '700',
    },
    comingSoon: {
        backgroundColor: theme.colors.warningLight,
        paddingHorizontal: 10,
        paddingVertical: 3,
        borderRadius: theme.borderRadius.full,
    },
    comingSoonText: {
        fontSize: 10,
        fontWeight: '700',
        color: theme.colors.warning,
    },
    checkCircle: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: theme.colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    cta: {
        marginTop: theme.layout.sectionGap,
    },
});
