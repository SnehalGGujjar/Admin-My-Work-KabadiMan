import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect, useRouter } from 'expo-router';
import React, { useCallback, useRef, useState } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { AppButton } from '../../components/AppButton';
import { AppCard } from '../../components/AppCard';
import { EmptyState } from '../../components/EmptyState';
import { HeroBanner } from '../../components/HeroBanner';
import { InfoCard } from '../../components/InfoCard';
import { OrderCard } from '../../components/OrderCard';
import { ScreenContainer } from '../../components/ScreenContainer';
import { Header } from '../../components/ui/Header';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { Order, orderService } from '../../services/orderService';
import { useAppStore } from '../../store';
import { theme } from '../../utils/theme';

const SUPPORTED_CITIES = ['Belagavi', 'Kolhapur', 'Dharwad', 'Bangalore'];

export default function HomeScreen() {
    const router = useRouter();
    const { user, selectedCity } = useAppStore();
    const [orders, setOrders] = useState<Order[]>([]);
    const fadeIn = useRef(new Animated.Value(0)).current;

    const loadOrders = async () => {
        const loadedOrders = await orderService.getOrders();
        setOrders(loadedOrders);
    };

    useFocusEffect(
        useCallback(() => {
            loadOrders();
            Animated.timing(fadeIn, {
                toValue: 1,
                duration: 500,
                useNativeDriver: true,
            }).start();
        }, [fadeIn])
    );

    const isCitySupported = selectedCity && SUPPORTED_CITIES.includes(selectedCity);

    if (!isCitySupported) {
        return (
            <ScreenContainer>
                <EmptyState
                    icon="location-outline"
                    title="Coming Soon!"
                    description="We are expanding rapidly and will be in your city soon!"
                />
            </ScreenContainer>
        );
    }

    const firstName = user?.name ? user.name.split(' ')[0] : 'User';

    return (
        <>
            <Header
                rightAction={
                    <TouchableOpacity
                        style={styles.notifBtn}
                        onPress={() => router.push('/notification' as any)}
                    >
                        <Ionicons name="notifications-outline" size={22} color={theme.colors.primary} />
                    </TouchableOpacity>
                }
            />
            <ScreenContainer scrollable contentContainerStyle={styles.container}>
                {/* Gradient Hero */}
                <LinearGradient
                    colors={theme.gradients.hero as any}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.hero}
                >
                    <View style={styles.heroDecor1} />
                    <View style={styles.heroDecor2} />

                    <View style={styles.heroHeader}>
                        <View>
                            <Text style={styles.greeting}>Welcome back,</Text>
                            <Text style={styles.greetingName}>{firstName} 👋</Text>
                        </View>
                    </View>

                    <HeroBanner
                        title="Turn Trash to Cash!"
                        subtitle="Schedule a doorstep pickup and get the best market rates."
                    />
                </LinearGradient>

                {/* CTA + Quick Actions */}
                <Animated.View style={[styles.actions, { opacity: fadeIn }]}>
                    <AppButton
                        title="CREATE PICKUP"
                        onPress={() => router.push('/pickup/create' as any)}
                        size="lg"
                        icon="add-circle-outline"
                        fullWidth
                        style={styles.ctaButton}
                    />

                    <View style={styles.actionRow}>
                        {[
                            { icon: 'time-outline' as const, label: 'CURRENT ORDER', colors: theme.gradients.primaryDark, route: '/pickup/current' },
                            { icon: 'bar-chart-outline' as const, label: 'PRICING', colors: ['#FF9800', '#FFB74D'] as [string, string], route: '/pricing' },
                        ].map((action, index) => (
                            <TouchableOpacity
                                key={index}
                                style={styles.actionCard}
                                onPress={() => router.push(action.route as any)}
                                activeOpacity={0.8}
                            >
                                <LinearGradient
                                    colors={action.colors as any}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 1 }}
                                    style={styles.actionIconBg}
                                >
                                    <Ionicons name={action.icon} size={22} color={theme.colors.white} />
                                </LinearGradient>
                                <Text style={styles.actionLabel}>{action.label}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </Animated.View>

                {/* Orders Section */}
                <View style={styles.section}>
                    <SectionHeader title="Your Orders" />

                    {orders.length === 0 ? (
                        <AppCard variant="outlined">
                            <View style={styles.emptyOrders}>
                                <View style={styles.emptyIcon}>
                                    <Ionicons name="cube-outline" size={32} color={theme.colors.textTertiary} />
                                </View>
                                <Text style={styles.emptyTitle}>No pickups yet</Text>
                                <Text style={styles.emptySub}>Schedule your first pickup to get started</Text>
                                <AppButton
                                    title="SCHEDULE PICKUP"
                                    variant="outline"
                                    size="sm"
                                    icon="add"
                                    onPress={() => router.push('/pickup/create' as any)}
                                    style={{ marginTop: theme.spacing.md }}
                                />
                            </View>
                        </AppCard>
                    ) : (
                        orders.map((order) => (
                            <OrderCard
                                key={order.id}
                                order={order}
                                onViewInvoice={() => router.push(`/orders/${order.id}/invoice` as any)}
                                onGiveFeedback={() => router.push(`/orders/${order.id}/feedback` as any)}
                                onMarkCompleted={async () => {
                                    await orderService.updateOrderStatus(order.id, 'Completed');
                                    loadOrders();
                                }}
                            />
                        ))
                    )}
                </View>

                {/* Features */}
                <View style={styles.section}>
                    <SectionHeader title="Why recycle with us?" />
                    <InfoCard icon="earth-outline" title="Eco Friendly" description="Safe disposal methods that protect the environment." />
                    <InfoCard icon="cash-outline" title="Transparent Pricing" description="Best market rates calculated transparently." />
                    <InfoCard icon="shield-checkmark-outline" title="Verified Partners" description="Only trusted and background-verified agents." />
                    <InfoCard icon="time-outline" title="Real-time Updates" description="Get instant status updates on your pickup." />
                </View>

                <View style={{ height: theme.spacing.xxl }} />
            </ScreenContainer>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 0,
    },
    hero: {
        paddingHorizontal: theme.layout.screenPadding,
        paddingTop: theme.spacing.xl,
        paddingBottom: theme.layout.screenPadding,
        overflow: 'hidden',
    },
    heroDecor1: {
        position: 'absolute',
        width: 200,
        height: 200,
        borderRadius: 100,
        backgroundColor: 'rgba(255,255,255,0.06)',
        top: -50,
        right: -50,
    },
    heroDecor2: {
        position: 'absolute',
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: 'rgba(255,255,255,0.04)',
        bottom: 30,
        left: -40,
    },
    heroHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: theme.spacing.lg,
    },
    greeting: {
        fontSize: theme.typography.sizes.sm,
        color: 'rgba(255,255,255,0.8)',
    },
    greetingName: {
        fontSize: theme.typography.sizes.xl,
        fontWeight: '800',
        color: theme.colors.white,
        marginTop: 2,
        letterSpacing: -0.3,
    },
    notifBtn: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: theme.colors.primaryLight,
        alignItems: 'center',
        justifyContent: 'center',
    },
    actions: {
        paddingHorizontal: theme.layout.screenPadding,
        marginTop: -theme.spacing.md,
    },
    ctaButton: {
        marginBottom: theme.spacing.md,
    },
    actionRow: {
        flexDirection: 'row',
        gap: theme.spacing.md,
    },
    actionCard: {
        flex: 1,
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.lg,
        padding: theme.layout.cardPadding,
        alignItems: 'center',
        ...(theme.shadows.md as any),
    },
    actionIconBg: {
        width: 44,
        height: 44,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: theme.spacing.sm,
    },
    actionLabel: {
        fontSize: theme.typography.sizes.xs,
        fontWeight: '700',
        color: theme.colors.text,
        textAlign: 'center',
        letterSpacing: 0.5,
        textTransform: 'uppercase',
    },
    section: {
        paddingHorizontal: theme.layout.screenPadding,
        marginTop: theme.layout.sectionGap,
    },
    emptyOrders: {
        alignItems: 'center',
        paddingVertical: theme.layout.screenPadding,
    },
    emptyIcon: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: theme.colors.card,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: theme.spacing.md,
    },
    emptyTitle: {
        fontSize: theme.typography.sizes.md,
        fontWeight: '700',
        color: theme.colors.text,
        marginBottom: 4,
    },
    emptySub: {
        fontSize: theme.typography.sizes.sm,
        color: theme.colors.textSecondary,
    },
});
