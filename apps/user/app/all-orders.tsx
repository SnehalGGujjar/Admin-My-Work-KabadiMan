import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { AppHeader } from '../components/AppHeader';
import { EmptyState } from '../components/EmptyState';
import { OrderCard } from '../components/OrderCard';
import { ScreenContainer } from '../components/ScreenContainer';
import { Order, orderService } from '../services/orderService';
import { theme } from '../utils/theme';

const historyStatuses = ['completed', 'cancelled'];

export default function AllOrdersScreen() {
    const router = useRouter();
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    const loadOrders = async () => {
        try {
            setLoading(true);
            const loadedOrders = await orderService.getOrders();
            const pastOrders = loadedOrders.filter((order: Order) =>
                historyStatuses.includes(String(order.status).toLowerCase())
            );
            pastOrders.sort((a: any, b: any) => new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime());
            setOrders(pastOrders);
        } catch (error) {
            console.error('Failed to load past orders', error);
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
            <AppHeader title="All Orders" showBack />
            <ScreenContainer scrollable contentContainerStyle={styles.container}>
                {loading ? (
                    <View style={styles.center}>
                        <ActivityIndicator size="large" color={theme.colors.primary} />
                        <Text style={styles.loadingText}>Loading history...</Text>
                    </View>
                ) : orders.length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <EmptyState
                            icon="receipt-outline"
                            title="No past orders"
                            description="You haven't completed any pickups yet."
                        />
                    </View>
                ) : (
                    <View style={styles.list}>
                        {orders.map((order) => (
                            <OrderCard
                                key={order.order_id || order.id}
                                order={order}
                                onPress={() =>
                                    router.push(`/orders/${order.order_id || order.id}` as any)
                                }
                                onViewInvoice={() =>
                                    router.push(`/orders/${order.order_id || order.id}/invoice` as any)
                                }
                                onGiveFeedback={() =>
                                    router.push(`/orders/${order.order_id || order.id}/feedback` as any)
                                }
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
    list: {
        gap: theme.spacing.md,
        paddingBottom: theme.spacing.xxl,
    },
});
