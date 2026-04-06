import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useRef } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Order } from '../services/orderService';
import { theme } from '../utils/theme';
import { AppButton } from './AppButton';
import { Chip } from './ui/Chip';

interface OrderCardProps {
    order: Order;
    isLatest?: boolean;
    onPress?: () => void;
    onViewInvoice?: () => void;
    onGiveFeedback?: () => void;
    onMarkCompleted?: () => void;
}

export const OrderCard = ({ order, isLatest, onPress, onViewInvoice, onGiveFeedback, onMarkCompleted }: OrderCardProps) => {
    const scale = useRef(new Animated.Value(1)).current;
    const router = useRouter();

    const dateInput = order.date || order.pickup_date || order.created_at;
    const formattedDate = dateInput ? new Date(dateInput).toLocaleDateString('en-US', {
        weekday: 'short', month: 'short', day: 'numeric'
    }) : 'TBD';

    const getStatusConfig = (status: Order['status']) => {
        const s = String(status).toLowerCase();
        switch (s) {
            case 'completed': return { color: theme.colors.success, bg: theme.colors.successLight, icon: 'checkmark-circle' as const, label: 'Completed' };
            case 'invoice_submitted': return { color: theme.colors.success, bg: theme.colors.successLight, icon: 'checkmark-circle' as const, label: 'Invoice Sent' };
            case 'cancelled': return { color: theme.colors.error, bg: theme.colors.errorLight, icon: 'close-circle' as const, label: 'Cancelled' };
            case 'assigned': return { color: '#F59E0B', bg: '#FEF3C7', icon: 'person' as const, label: 'Assigned' };
            case 'on_the_way': return { color: '#3B82F6', bg: '#DBEAFE', icon: 'bicycle' as const, label: 'On The Way' };
            case 'arrived': return { color: '#6366F1', bg: '#E0E7FF', icon: 'location' as const, label: 'Arrived' };
            case 'collecting': return { color: '#8B5CF6', bg: '#EDE9FE', icon: 'cube' as const, label: 'Collecting' };
            case 'pending': return { color: theme.colors.primary, bg: theme.colors.primaryLight, icon: 'time' as const, label: 'Pending' };
            default: return { color: theme.colors.primary, bg: theme.colors.primaryLight, icon: 'time' as const, label: 'Booked' };
        }
    };

    const statusConfig = getStatusConfig(order.status);

    const handlePressIn = () => {
        Animated.spring(scale, { toValue: 0.98, useNativeDriver: true, ...theme.animation.spring }).start();
    };

    const handlePressOut = () => {
        Animated.spring(scale, { toValue: 1, useNativeDriver: true, ...theme.animation.spring }).start();
    };

    return (
        <Animated.View style={[styles.card, { transform: [{ scale }] }]}>
            <TouchableOpacity
                activeOpacity={0.95}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                onPress={() => onPress?.()}
            >
                {/* Status strip */}
                <View style={[styles.statusStrip, { backgroundColor: statusConfig.color }]} />

                {/* Header row */}
                <View style={styles.header}>
                    <View style={styles.headerLeft}>
                        <View style={{flexDirection: 'row', alignItems: 'center', marginBottom: 4}}>
                            <Text style={styles.orderId}>Order #{String(order.order_id || order.id).slice(-4)}</Text>
                            {isLatest && <View style={styles.latestBadge}><Text style={styles.latestText}>Latest</Text></View>}
                        </View>
                        <View style={styles.dateRow}>
                            <Ionicons name="calendar-outline" size={13} color={theme.colors.textSecondary} />
                            <Text style={styles.dateText}>{dateInput ? formattedDate : 'TBD'}</Text>
                            <View style={styles.dot} />
                            <Ionicons name="time-outline" size={13} color={theme.colors.textSecondary} />
                            <Text style={styles.dateText}>{order.time_slot || order.timeSlot || 'Not Scheduled'}</Text>
                        </View>
                        <Text style={[styles.dateText, {marginTop: 4}]}>
                            Created: {order.created_at ? new Date(order.created_at).toLocaleString([], {month:'short', day:'numeric', hour:'2-digit', minute:'2-digit'}) : 'Unknown'}
                        </Text>
                    </View>
                    <View style={[styles.statusBadge, { backgroundColor: statusConfig.bg }]}>
                        <Ionicons name={statusConfig.icon} size={12} color={statusConfig.color} />
                        <Text style={[styles.statusText, { color: statusConfig.color }]}>{statusConfig.label}</Text>
                    </View>
                </View>

                <View style={styles.divider} />

                {/* Chips */}
                <View style={styles.chipRow}>
                    {(order.items?.map((i: any) => i.scrap_type) || order.scrapTypes || order.scrap_types || []).slice(0, 4).map((type: any, index: number) => (
                        <Chip
                            key={`${type}-${index}`}
                            label={String(type).charAt(0).toUpperCase() + String(type).slice(1)}
                            color={theme.colors.primary}
                            selected
                        />
                    ))}
                </View>

                {/* Actions */}
                <View style={styles.actionRow}>
                    {['completed', 'invoice_submitted'].includes(String(order.status).toLowerCase()) && (
                        <AppButton
                            title="Invoice"
                            onPress={() => onViewInvoice?.()}
                            variant="outline"
                            size="sm"
                            icon="receipt-outline"
                            style={styles.actionBtn}
                        />
                    )}
                    {String(order.status).toLowerCase() === 'completed' && !order.feedback && (
                        <AppButton
                            title="Feedback"
                            onPress={() => onGiveFeedback?.()}
                            size="sm"
                            icon="star-outline"
                            style={styles.actionBtn}
                        />
                    )}
                    {String(order.status).toLowerCase() === 'completed' && order.feedback && (
                        <View style={styles.feedbackBadge}>
                            <Ionicons name="checkmark-circle" size={14} color={theme.colors.success} />
                            <Text style={styles.feedbackText}>Reviewed</Text>
                        </View>
                    )}
                </View>
            </TouchableOpacity>

            {order.status === 'Booked' && onMarkCompleted && (
                <AppButton
                    title="[Simulator] Mark Completed"
                    onPress={onMarkCompleted}
                    variant="ghost"
                    size="sm"
                    style={styles.mockBtn}
                />
            )}
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.lg,
        padding: theme.layout.cardPadding,
        marginBottom: theme.spacing.md,
        overflow: 'hidden',
        position: 'relative',
        ...(theme.shadows.md as any),
    },
    statusStrip: {
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        width: 4,
        borderTopLeftRadius: theme.borderRadius.lg,
        borderBottomLeftRadius: theme.borderRadius.lg,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        paddingLeft: theme.spacing.sm,
    },
    headerLeft: {
        flex: 1,
    },
    orderId: {
        fontSize: theme.typography.sizes.md,
        fontWeight: '700',
        color: theme.colors.text,
    },
    latestBadge: {
        backgroundColor: theme.colors.primary,
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
        marginLeft: 8,
    },
    latestText: {
        color: theme.colors.white,
        fontSize: 10,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
    dateRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    dateText: {
        fontSize: theme.typography.sizes.xs,
        color: theme.colors.textSecondary,
    },
    dot: {
        width: 3,
        height: 3,
        borderRadius: 1.5,
        backgroundColor: theme.colors.textTertiary,
        marginHorizontal: 2,
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: theme.borderRadius.full,
        gap: 4,
    },
    statusText: {
        fontSize: theme.typography.sizes.xs,
        fontWeight: '700',
    },
    divider: {
        height: 1,
        backgroundColor: theme.colors.divider,
        marginVertical: theme.spacing.md,
    },
    chipRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: theme.spacing.sm,
        marginBottom: theme.spacing.md,
        paddingLeft: theme.spacing.sm,
    },
    actionRow: {
        flexDirection: 'row',
        gap: theme.spacing.sm,
        alignItems: 'center',
        paddingLeft: theme.spacing.sm,
    },
    actionBtn: {
        flex: 1,
    },
    feedbackBadge: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: theme.colors.successLight,
        borderRadius: theme.borderRadius.full,
        paddingVertical: 8,
        gap: 4,
    },
    feedbackText: {
        fontSize: theme.typography.sizes.xs,
        fontWeight: '700',
        color: theme.colors.success,
    },
    mockBtn: {
        marginTop: theme.spacing.sm,
    },
});
