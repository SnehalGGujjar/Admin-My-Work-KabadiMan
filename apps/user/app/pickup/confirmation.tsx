import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { AppButton } from '../../components/AppButton';
import { ScreenContainer } from '../../components/ScreenContainer';
import { theme } from '../../utils/theme';

export default function PickupConfirmationScreen() {
    const router = useRouter();
    const [pickupData, setPickupData] = useState<any>(null);
    const scaleAnim = useRef(new Animated.Value(0)).current;
    const fadeIn = useRef(new Animated.Value(0)).current;
    const ringScale = useRef(new Animated.Value(0.8)).current;

    useEffect(() => {
        loadPickupData();

        Animated.sequence([
            Animated.spring(scaleAnim, {
                toValue: 1,
                useNativeDriver: true,
                ...theme.animation.springBouncy,
            }),
            Animated.timing(fadeIn, {
                toValue: 1,
                duration: 400,
                useNativeDriver: true,
            }),
        ]).start();

        Animated.loop(
            Animated.sequence([
                Animated.timing(ringScale, { toValue: 1.3, duration: 1500, useNativeDriver: true }),
                Animated.timing(ringScale, { toValue: 0.8, duration: 1500, useNativeDriver: true }),
            ])
        ).start();
    }, [scaleAnim, fadeIn, ringScale]);

    const loadPickupData = async () => {
        try {
            const data = await AsyncStorage.getItem('current_pickup');
            if (data) setPickupData(JSON.parse(data));
        } catch (e) {
            console.error('Failed to load pickup data');
        }
    };

    if (!pickupData) return null;

    const date = new Date(pickupData.date);
    const dateStr = date.toLocaleDateString('en-US', {
        weekday: 'short', month: 'short', day: 'numeric'
    });

    return (
        <ScreenContainer scrollable={false} contentContainerStyle={styles.container}>
            <View style={styles.successSection}>
                <Animated.View style={[
                    styles.pulseRing,
                    {
                        transform: [{ scale: ringScale }],
                        opacity: ringScale.interpolate({
                            inputRange: [0.8, 1.3],
                            outputRange: [0.4, 0],
                        }),
                    },
                ]} />
                <Animated.View style={[styles.successCircle, { transform: [{ scale: scaleAnim }] }]}>
                    <Ionicons name="checkmark" size={48} color={theme.colors.white} />
                </Animated.View>
                <Animated.View style={{ opacity: fadeIn }}>
                    <Text style={styles.title}>Pickup Scheduled!</Text>
                    <Text style={styles.subtitle}>Our agent will arrive at your{'\n'}location as scheduled.</Text>
                </Animated.View>
            </View>

            <Animated.View style={[styles.card, { opacity: fadeIn }]}>
                <Text style={styles.cardTitle}>Booking Summary</Text>

                <View style={styles.row}>
                    <View style={styles.rowIcon}>
                        <Ionicons name="calendar-outline" size={18} color={theme.colors.primary} />
                    </View>
                    <View style={styles.rowContent}>
                        <Text style={styles.rowLabel}>Date</Text>
                        <Text style={styles.rowValue}>{dateStr}</Text>
                    </View>
                </View>

                <View style={styles.rowDivider} />

                <View style={styles.row}>
                    <View style={styles.rowIcon}>
                        <Ionicons name="time-outline" size={18} color={theme.colors.primary} />
                    </View>
                    <View style={styles.rowContent}>
                        <Text style={styles.rowLabel}>Time Slot</Text>
                        <Text style={styles.rowValue}>{pickupData.timeSlot}</Text>
                    </View>
                </View>

                <View style={styles.rowDivider} />

                <View style={styles.row}>
                    <View style={styles.rowIcon}>
                        <Ionicons name="cube-outline" size={18} color={theme.colors.primary} />
                    </View>
                    <View style={styles.rowContent}>
                        <Text style={styles.rowLabel}>Scrap Types</Text>
                        <Text style={styles.rowValue}>
                            {pickupData.types.map((t: string) =>
                                t.charAt(0).toUpperCase() + t.slice(1)
                            ).join(', ')}
                        </Text>
                    </View>
                </View>
            </Animated.View>

            <View style={styles.infoBox}>
                <Ionicons name="information-circle" size={20} color={theme.colors.primary} />
                <Text style={styles.infoText}>
                    You will be notified when the partner arrives. Keep your scrap ready.
                </Text>
            </View>

            <Animated.View style={[styles.footer, { opacity: fadeIn }]}>
                <AppButton
                    title="Track Status"
                    onPress={() => router.push('/pickup/waiting')}
                    size="lg"
                    icon="navigate-outline"
                    iconPosition="right"
                    fullWidth
                />
                <AppButton
                    title="Back to Home"
                    onPress={() => router.replace('/home')}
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
        padding: theme.layout.screenPadding,
    },
    successSection: {
        alignItems: 'center',
        marginTop: theme.spacing.xxl,
        marginBottom: theme.layout.sectionGap,
    },
    pulseRing: {
        position: 'absolute',
        width: 120,
        height: 120,
        borderRadius: 60,
        borderWidth: 3,
        borderColor: theme.colors.success,
        top: 0,
    },
    successCircle: {
        width: 96,
        height: 96,
        borderRadius: 48,
        backgroundColor: theme.colors.success,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: theme.layout.sectionGap,
        ...(theme.shadows.lg as any),
    },
    title: {
        fontSize: theme.typography.sizes.xxl,
        fontWeight: '800',
        color: theme.colors.text,
        textAlign: 'center',
        marginBottom: theme.spacing.sm,
        letterSpacing: -0.3,
    },
    subtitle: {
        fontSize: theme.typography.sizes.md,
        color: theme.colors.textSecondary,
        textAlign: 'center',
        lineHeight: 22,
    },
    card: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.lg,
        padding: theme.layout.screenPadding,
        ...(theme.shadows.md as any),
        marginBottom: theme.spacing.lg,
    },
    cardTitle: {
        fontSize: theme.typography.sizes.lg,
        fontWeight: '700',
        color: theme.colors.text,
        marginBottom: theme.spacing.lg,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    rowIcon: {
        width: 36,
        height: 36,
        borderRadius: 10,
        backgroundColor: theme.colors.primaryLight,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: theme.spacing.md,
    },
    rowContent: {
        flex: 1,
    },
    rowLabel: {
        fontSize: theme.typography.sizes.xs,
        color: theme.colors.textSecondary,
        fontWeight: '500',
        marginBottom: 2,
    },
    rowValue: {
        fontSize: theme.typography.sizes.md,
        fontWeight: '600',
        color: theme.colors.text,
    },
    rowDivider: {
        height: 1,
        backgroundColor: theme.colors.divider,
        marginVertical: theme.spacing.md,
        marginLeft: 48,
    },
    infoBox: {
        flexDirection: 'row',
        backgroundColor: theme.colors.primaryLight,
        borderRadius: theme.borderRadius.md,
        padding: theme.spacing.md,
        marginBottom: theme.layout.sectionGap,
        gap: theme.spacing.sm,
    },
    infoText: {
        flex: 1,
        fontSize: theme.typography.sizes.sm,
        color: theme.colors.text,
        lineHeight: 20,
    },
    footer: {
        marginTop: 'auto',
        gap: theme.spacing.sm,
    },
});
