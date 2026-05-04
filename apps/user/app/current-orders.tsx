import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { AppButton } from '../components/AppButton';
import { AppHeader } from '../components/AppHeader';
import { EmptyState } from '../components/EmptyState';
import { OrderCard } from '../components/OrderCard';
import { ScreenContainer } from '../components/ScreenContainer';
import { Order, orderService } from '../services/orderService';
import { theme } from '../utils/theme';

const activeStatuses = [
    'pending',
    'assigned',
    'on_the_way',
    'arrived',
    'collecting',
    'booked' // Adding fallback for legacy status string
];

export default function CurrentOrdersScreen() {
    const router = useRouter();
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    const loadOrders = async () => {
        try {
            setLoading(true);
            const loadedOrders = await orderService.getOrders();
            const activeOrders = loadedOrders.filter((order: Order) =>
                activeStatuses.includes(String(order.status).toLowerCase())
            );
            activeOrders.sort((a: any, b: any) => new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime());
            setOrders(activeOrders);
        } catch (error) {
            console.error('Failed to load active orders', error);
        } finally {
            setLoading(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            loadOrders();
        }, [])
    );

    return (
        <>
            <AppHeader title="Current Orders" showBack />
            <ScreenContainer scrollable contentContainerStyle={styles.container}>
                {loading ? (
                    <View style={styles.center}>
                        <ActivityIndicator size="large" color={theme.colors.primary} />
                        <Text style={styles.loadingText}>Loading orders...</Text>
                    </View>
                ) : orders.length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <EmptyState
                            icon="cube-outline"
                            title="No active orders"
                            description="You don't have any pickups in progress at the moment."
                        />
                        <AppButton
                            title="SCHEDULE PICKUP"
                            onPress={() => router.push('/pickup/create' as any)}
                            icon="add"
                            style={styles.scheduleBtn}
                        />
                    </View>
                ) : (
                    <View style={styles.list}>
                        {orders.map((order: Order, index: number) => (
                            <OrderCard
                                key={order.order_id || order.id}
                                order={order}
                                isLatest={index === 0}
                                onPress={() =>
                                    router.push(`/orders/${order.order_id || order.id}` as any)
                                }
                                onViewInvoice={() =>
                                    router.push(`/orders/${order.order_id || order.id}/invoice` as any)
                                }
                                onGiveFeedback={() =>
                                    router.push(`/orders/${order.order_id || order.id}/feedback` as any)
                                }
                                onMarkCompleted={async () => {
                                    await orderService.updateOrderStatus(order.id, 'completed');
                                    loadOrders();
                                }}
                            />
                        ))}
                    </View>
                )}
            </ScreenContainer>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: theme.spacing.lg,
    },
    center: {
        paddingVertical: 60,
        alignItems: 'center',
    },
    loadingText: {
        marginTop: theme.spacing.md,
        fontSize: theme.typography.sizes.md,
        color: theme.colors.textSecondary,
    },
    emptyContainer: {
        paddingTop: 40,
        alignItems: 'center',
    },
    scheduleBtn: {
        marginTop: theme.spacing.xl,
        width: '100%',
    },
    list: {
        gap: theme.spacing.md,
        paddingBottom: theme.spacing.xxl,
    },
});
