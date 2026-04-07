import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { AppHeader } from '../../components/AppHeader';
import { EmptyState } from '../../components/EmptyState';
import { ScreenContainer } from '../../components/ScreenContainer';
import { Order, orderService } from '../../services/orderService';
import { theme } from '../../utils/theme';

export default function TotalEarnedScreen() {
    const { t } = useTranslation();
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    const loadOrders = async () => {
        try {
            setLoading(true);
            const all = await orderService.getOrders();
            const completed = all.filter((o: Order) => String(o.status).toLowerCase() === 'completed');
            setOrders(completed);
        } catch (e) {
            console.error('Failed to load orders', e);
        } finally {
            setLoading(false);
        }
    };

    useFocusEffect(useCallback(() => { loadOrders(); }, []));

    const totalAmount = orders.reduce((sum, o) => sum + (o.total_amount || o.amount || 0), 0);

    return (
        <>
            <AppHeader title={t('totalEarned')} showBack />
            <ScreenContainer scrollable contentContainerStyle={styles.container}>
                {loading ? (
                    <View style={styles.center}>
                        <ActivityIndicator size="large" color={theme.colors.primary} />
                    </View>
                ) : orders.length === 0 ? (
                    <EmptyState
                        icon="wallet-outline"
                        title={t('noEarningsYet')}
                        description={t('noEarningsDesc')}
                    />
                ) : (
                    <>
                        <View style={styles.descBox}>
                            <Ionicons name="cash-outline" size={24} color={theme.colors.primary} />
                            <Text style={styles.descText}>{t('totalEarnedDescription')}</Text>
                        </View>

                        {orders.map((order, idx) => (
                            <View key={order.order_id || order.id || idx} style={styles.orderRow}>
                                <View style={styles.orderLeft}>
                                    <View style={styles.orderIconBg}>
                                        <Ionicons name="receipt-outline" size={18} color={theme.colors.primary} />
                                    </View>
                                    <View>
                                        <Text style={styles.orderId}>Order #{order.order_id || order.id}</Text>
                                        <Text style={styles.orderDate}>
                                            {order.created_at ? new Date(order.created_at).toLocaleDateString() : order.date || '-'}
                                        </Text>
                                    </View>
                                </View>
                                <Text style={styles.orderAmount}>
                                    ₹{order.total_amount || order.amount || '—'}
                                </Text>
                            </View>
                        ))}

                        <View style={styles.totalBox}>
                            <Text style={styles.totalLabel}>{t('totalAmount')}</Text>
                            <Text style={styles.totalValue}>₹{totalAmount || '—'}</Text>
                        </View>

                        <View style={styles.thanksBox}>
                            <Ionicons name="heart" size={20} color={theme.colors.error} />
                            <Text style={styles.thanksText}>{t('thanksSelling')}</Text>
                        </View>
                    </>
                )}
            </ScreenContainer>
        </>
    );
}

const styles = StyleSheet.create({
    container: { padding: theme.layout.screenPadding, paddingBottom: theme.spacing.xxxl },
    center: { paddingVertical: 60, alignItems: 'center' },
    descBox: {
        flexDirection: 'row', alignItems: 'center', gap: theme.spacing.md,
        backgroundColor: theme.colors.primaryLight, borderRadius: theme.borderRadius.lg,
        padding: theme.layout.cardPadding, marginBottom: theme.layout.sectionGap,
    },
    descText: { flex: 1, fontSize: theme.typography.sizes.sm, color: theme.colors.primaryDark, fontWeight: '600', lineHeight: 20 },
    orderRow: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
        backgroundColor: theme.colors.surface, borderRadius: theme.borderRadius.lg,
        padding: theme.layout.cardPadding, marginBottom: theme.spacing.sm,
        borderWidth: 1, borderColor: theme.colors.borderLight,
    },
    orderLeft: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.md },
    orderIconBg: {
        width: 36, height: 36, borderRadius: 10,
        backgroundColor: theme.colors.primaryLight, alignItems: 'center', justifyContent: 'center',
    },
    orderId: { fontSize: theme.typography.sizes.md, fontWeight: '600', color: theme.colors.text },
    orderDate: { fontSize: theme.typography.sizes.xs, color: theme.colors.textSecondary, marginTop: 2 },
    orderAmount: { fontSize: theme.typography.sizes.lg, fontWeight: '800', color: theme.colors.primary },
    totalBox: {
        flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
        backgroundColor: theme.colors.primary, borderRadius: theme.borderRadius.lg,
        padding: theme.layout.cardPadding, marginTop: theme.spacing.lg,
    },
    totalLabel: { fontSize: theme.typography.sizes.md, fontWeight: '600', color: theme.colors.white },
    totalValue: { fontSize: theme.typography.sizes.xl, fontWeight: '800', color: theme.colors.white },
    thanksBox: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
        gap: theme.spacing.sm, marginTop: theme.layout.sectionGap,
    },
    thanksText: { fontSize: theme.typography.sizes.md, fontWeight: '600', color: theme.colors.textSecondary },
});
