import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { AppHeader } from '../../../components/AppHeader';
import { InvoiceTemplate } from '../../../components/InvoiceTemplate';
import { ScreenContainer } from '../../../components/ScreenContainer';
import { Order, orderService } from '../../../services/orderService';
import { theme } from '../../../utils/theme';

export default function InvoiceScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const [order, setOrder] = useState<Order | null>(null);

    useEffect(() => {
        if (id) {
            orderService.getOrderById(id).then(setOrder);
        }
    }, [id]);

    if (!order) {
        return (
            <>
                <AppHeader title="Invoice" showBack />
                <ScreenContainer contentContainerStyle={styles.center}>
                    <Text>Loading invoice...</Text>
                </ScreenContainer>
            </>
        );
    }

    // Generate mock items based on scrap types selected
    const scrapTypes = order.scrapTypes || order.scrap_types || [];
    const mockItems = scrapTypes.map(type => {
        const weightStr = (Math.floor(Math.random() * 10) + 1).toString() + ' kg';
        const rateStr = '₹' + (Math.floor(Math.random() * 20) + 5).toString();
        const amountStr = '₹' + (parseInt(weightStr) * parseInt(rateStr.substring(1))).toString();

        return {
            name: type,
            weight: weightStr,
            rate: rateStr,
            amount: amountStr
        };
    });

    const totalAmount = mockItems.reduce((acc, curr) => acc + parseInt(curr.amount.substring(1)), 0);

    const formattedDate = new Date(order.date).toLocaleDateString();

    return (
        <>
            <AppHeader title="Invoice Details" showBack />
            <ScreenContainer scrollable contentContainerStyle={styles.container}>
                <InvoiceTemplate
                    orderId={String(order.id)}
                    date={formattedDate}
                    time={order.timeSlot || order.time_slot || ''}
                    items={mockItems}
                    totalAmount={`₹${totalAmount}`}
                />
            </ScreenContainer>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: theme.spacing.md,
    },
    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    }
});
