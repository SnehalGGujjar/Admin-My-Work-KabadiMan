import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { AppButton } from '../../components/AppButton';
import { ScreenContainer } from '../../components/ScreenContainer';
import { theme } from '../../utils/theme';

export default function PickupConfirmationScreen() {
    const router = useRouter();
    const scaleAnim = useRef(new Animated.Value(0)).current;
    const fadeIn = useRef(new Animated.Value(0)).current;
    const ringScale = useRef(new Animated.Value(0.8)).current;
    const slideUp = useRef(new Animated.Value(30)).current;

    useEffect(() => {
        Animated.sequence([
            Animated.spring(scaleAnim, {
                toValue: 1,
                useNativeDriver: true,
                ...theme.animation.springBouncy,
            }),
            Animated.parallel([
                Animated.timing(fadeIn, {
                    toValue: 1,
                    duration: 400,
                    useNativeDriver: true,
                }),
                Animated.timing(slideUp, {
                    toValue: 0,
                    duration: 400,
                    useNativeDriver: true,
                }),
            ]),
        ]).start();

        Animated.loop(
            Animated.sequence([
                Animated.timing(ringScale, { toValue: 1.4, duration: 1500, useNativeDriver: true }),
                Animated.timing(ringScale, { toValue: 0.8, duration: 1500, useNativeDriver: true }),
            ])
        ).start();
    }, [scaleAnim, fadeIn, ringScale, slideUp]);

    return (
        <ScreenContainer scrollable={false} contentContainerStyle={styles.container}>
            <View style={styles.successSection}>
                {/* Pulsing rings */}
                <Animated.View style={[
                    styles.pulseRing,
                    {
                        transform: [{ scale: ringScale }],
                        opacity: ringScale.interpolate({
                            inputRange: [0.8, 1.4],
                            outputRange: [0.4, 0],
                        }),
                    },
                ]} />
                <Animated.View style={[
                    styles.pulseRing2,
                    {
                        transform: [{ scale: Animated.multiply(ringScale, 0.85) }],
                        opacity: ringScale.interpolate({
                            inputRange: [0.8, 1.4],
                            outputRange: [0.25, 0],
                        }),
                    },
                ]} />

                {/* Success checkmark */}
                <Animated.View style={[styles.successCircle, { transform: [{ scale: scaleAnim }] }]}>
                    <Ionicons name="checkmark" size={52} color={theme.colors.white} />
                </Animated.View>

                <Animated.View style={{ opacity: fadeIn, transform: [{ translateY: slideUp }] }}>
                    <Text style={styles.title}>Order Placed! 🎉</Text>
                    <Text style={styles.subtitle}>
                        A pickup partner will be{'\n'}assigned to you soon.
                    </Text>
                </Animated.View>
            </View>

            {/* Info card */}
            <Animated.View style={[styles.infoCard, { opacity: fadeIn, transform: [{ translateY: slideUp }] }]}>
                <View style={styles.infoRow}>
                    <View style={styles.infoIcon}>
                        <Ionicons name="person-outline" size={20} color={theme.colors.primary} />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.infoLabel}>Partner Assignment</Text>
                        <Text style={styles.infoValue}>We're finding the best partner near you</Text>
                    </View>
                </View>
                <View style={styles.infoDivider} />
                <View style={styles.infoRow}>
                    <View style={styles.infoIcon}>
                        <Ionicons name="notifications-outline" size={20} color={theme.colors.primary} />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.infoLabel}>Stay Updated</Text>
                        <Text style={styles.infoValue}>You'll be notified once a partner accepts</Text>
                    </View>
                </View>
                <View style={styles.infoDivider} />
                <View style={styles.infoRow}>
                    <View style={styles.infoIcon}>
                        <Ionicons name="cube-outline" size={20} color={theme.colors.primary} />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.infoLabel}>Keep Scrap Ready</Text>
                        <Text style={styles.infoValue}>Have your scrap sorted and accessible</Text>
                    </View>
                </View>
            </Animated.View>

            <Animated.View style={[styles.footer, { opacity: fadeIn }]}>
                <AppButton
                    title="Go to Home"
                    onPress={() => router.replace('/home')}
                    size="lg"
                    icon="home-outline"
                    iconPosition="right"
                    fullWidth
                />
                <AppButton
                    title="View My Orders"
                    onPress={() => router.replace('/my-orders' as any)}
                    variant="outline"
                    size="lg"
                    icon="receipt-outline"
                    iconPosition="right"
                    fullWidth
                />
            </Animated.View>
        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: theme.layout.screenPadding,
    },
    successSection: {
        alignItems: 'center',
        marginTop: theme.spacing.xxxl,
        marginBottom: theme.layout.sectionGap,
    },
    pulseRing: {
        position: 'absolute',
        width: 140,
        height: 140,
        borderRadius: 70,
        borderWidth: 3,
        borderColor: theme.colors.success,
        top: -10,
    },
    pulseRing2: {
        position: 'absolute',
        width: 170,
        height: 170,
        borderRadius: 85,
        borderWidth: 2,
        borderColor: theme.colors.success,
        top: -25,
    },
    successCircle: {
        width: 110,
        height: 110,
        borderRadius: 55,
        backgroundColor: theme.colors.success,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: theme.layout.sectionGap,
        ...(theme.shadows.lg as any),
    },
    title: {
        fontSize: 30,
        fontWeight: '800',
        color: theme.colors.text,
        textAlign: 'center',
        marginBottom: theme.spacing.sm,
        letterSpacing: -0.3,
    },
    subtitle: {
        fontSize: 16,
        color: theme.colors.textSecondary,
        textAlign: 'center',
        lineHeight: 24,
    },
    infoCard: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.lg,
        padding: theme.layout.screenPadding,
        ...(theme.shadows.md as any),
        marginBottom: theme.spacing.lg,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    infoIcon: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: theme.colors.primaryLight,
        alignItems: 'center',
        justifyContent: 'center',
    },
    infoLabel: {
        fontSize: 14,
        fontWeight: '700',
        color: theme.colors.text,
    },
    infoValue: {
        fontSize: 12,
        color: theme.colors.textSecondary,
        marginTop: 2,
    },
    infoDivider: {
        height: 1,
        backgroundColor: theme.colors.divider,
        marginVertical: 12,
        marginLeft: 52,
    },
    footer: {
        marginTop: 'auto',
        gap: theme.spacing.sm,
    },
});
