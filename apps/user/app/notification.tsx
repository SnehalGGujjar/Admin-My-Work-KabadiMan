import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { AppButton } from '../components/AppButton';
import { ScreenContainer } from '../components/ScreenContainer';
import { theme } from '../utils/theme';

export default function NotificationPermissionScreen() {
    const router = useRouter();
    const pulseAnim = useRef(new Animated.Value(1)).current;
    const fadeIn = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(pulseAnim, { toValue: 1.15, duration: 1000, useNativeDriver: true }),
                Animated.timing(pulseAnim, { toValue: 1, duration: 1000, useNativeDriver: true }),
            ])
        ).start();
        Animated.timing(fadeIn, { toValue: 1, duration: 600, useNativeDriver: true }).start();
    }, [pulseAnim, fadeIn]);

    return (
        <ScreenContainer scrollable={false} contentContainerStyle={styles.container}>
            <View style={styles.imageContainer}>
                <Animated.View style={[
                    styles.pulseRing,
                    {
                        transform: [{ scale: pulseAnim }],
                        opacity: pulseAnim.interpolate({
                            inputRange: [1, 1.15],
                            outputRange: [0.3, 0],
                        }),
                    },
                ]} />
                <View style={styles.iconCircle}>
                    <Ionicons name="notifications" size={56} color={theme.colors.primary} />
                </View>
                <View style={styles.badge}>
                    <Text style={styles.badgeText}>1</Text>
                </View>
            </View>

            <Animated.View style={[styles.textBlock, { opacity: fadeIn }]}>
                <Text style={styles.title}>Stay Updated!</Text>
                <Text style={styles.desc}>
                    Enable notifications to receive real-time updates about your pickup requests and exclusive price alerts.
                </Text>
            </Animated.View>

            <Animated.View style={[styles.actions, { opacity: fadeIn }]}>
                <AppButton
                    title="Allow Notifications"
                    onPress={() => router.back()}
                    size="lg"
                    icon="notifications-outline"
                    fullWidth
                />
                <AppButton
                    title="Maybe Later"
                    onPress={() => router.back()}
                    variant="ghost"
                    size="lg"
                    fullWidth
                />
            </Animated.View>
        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'space-between',
    },
    imageContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    pulseRing: {
        position: 'absolute',
        width: 200,
        height: 200,
        borderRadius: 100,
        borderWidth: 3,
        borderColor: theme.colors.primary,
    },
    iconCircle: {
        width: 130,
        height: 130,
        borderRadius: 65,
        backgroundColor: theme.colors.primaryLight,
        alignItems: 'center',
        justifyContent: 'center',
    },
    badge: {
        position: 'absolute',
        top: '22%',
        right: '28%',
        backgroundColor: theme.colors.error,
        width: 28,
        height: 28,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 3,
        borderColor: theme.colors.background,
    },
    badgeText: {
        color: theme.colors.white,
        fontWeight: '800',
        fontSize: theme.typography.sizes.xs,
    },
    textBlock: {
        alignItems: 'center',
        marginBottom: theme.spacing.xxl,
    },
    title: {
        fontSize: theme.typography.sizes.xxl,
        fontWeight: '800',
        color: theme.colors.text,
        marginBottom: theme.spacing.md,
        letterSpacing: -0.3,
    },
    desc: {
        fontSize: theme.typography.sizes.md,
        color: theme.colors.textSecondary,
        textAlign: 'center',
        lineHeight: 24,
        maxWidth: 300,
    },
    actions: {
        width: '100%',
        gap: theme.spacing.sm,
        paddingBottom: theme.spacing.lg,
    },
});
