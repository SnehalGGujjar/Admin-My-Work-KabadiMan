import { useFocusEffect, useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { AppButton } from '../../components/AppButton';
import { AppHeader } from '../../components/AppHeader';
import { EmptyState } from '../../components/EmptyState';
import { OrderCard } from '../../components/OrderCard';
import { ScreenContainer } from '../../components/ScreenContainer';
import { Order, orderService } from '../../services/orderService';
import { theme } from '../../utils/theme';

export default function PickupRequestsScreen() {
    const { t } = useTranslation();
    const router = useRouter();
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    const loadOrders = async () => {
        try {
            setLoading(true);
            const loadedOrders = await orderService.getOrders();
            const sorted = [...loadedOrders].sort(
                (a: any, b: any) => new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime()
            );
            setOrders(sorted);
        } catch (error) {
            console.error('Failed to load orders', error);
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
            <AppHeader title={t('pickupRequests')} showBack />
            <ScreenContainer scrollable contentContainerStyle={styles.container}>
                {loading ? (
                    <View style={styles.center}>
                        <ActivityIndicator size="large" color={theme.colors.primary} />
                    </View>
                ) : orders.length === 0 ? (
                    <EmptyState
                        icon="cube-outline"
                        title={t('emptyPickupRequests')}
                        action={
                            <AppButton
                                title={t('sellKabadNow')}
                                onPress={() => router.push('/pickup/create' as any)}
                                size="lg"
                                icon="add-circle-outline"
                                fullWidth
                            />
                        }
                    />
                ) : (
                    <View style={styles.list}>
                        {orders.map((order) => (
                            <OrderCard
                                key={order.order_id || order.id}
                                order={order}
                                onPress={() => router.push(`/orders/${order.order_id || order.id}` as any)}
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
    list: {
        gap: theme.spacing.md,
        paddingBottom: theme.spacing.xxl,
    },
});
