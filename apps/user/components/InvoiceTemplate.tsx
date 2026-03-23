import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../utils/theme';

interface InvoiceItem {
    name: string;
    weight: string;
    rate: string;
    amount: string;
}

interface InvoiceTemplateProps {
    orderId: string;
    date: string;
    time: string;
    items: InvoiceItem[];
    totalAmount: string;
}

export const InvoiceTemplate = ({ orderId, date, time, items, totalAmount }: InvoiceTemplateProps) => {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Ionicons name="leaf" size={40} color={theme.colors.primary} />
                <Text style={styles.brandTitle}>The KABADI Man</Text>
                <Text style={styles.invoiceTag}>PICKUP INVOICE</Text>
            </View>

            <View style={styles.metaDataRow}>
                <View>
                    <Text style={styles.metaLabel}>Order ID</Text>
                    <Text style={styles.metaValue}>{orderId}</Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                    <Text style={styles.metaLabel}>Date & Time</Text>
                    <Text style={styles.metaValue}>{date}</Text>
                    <Text style={styles.metaValue}>{time}</Text>
                </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.tableHeader}>
                <Text style={[styles.tableCol, { flex: 2 }]}>Scrap</Text>
                <Text style={styles.tableCol}>Qty</Text>
                <Text style={styles.tableCol}>Rate</Text>
                <Text style={[styles.tableCol, { textAlign: 'right' }]}>Total</Text>
            </View>

            {items.map((item, index) => (
                <View key={index} style={styles.tableRow}>
                    <Text style={[styles.tableCell, { flex: 2 }]}>{item.name}</Text>
                    <Text style={styles.tableCell}>{item.weight}</Text>
                    <Text style={styles.tableCell}>{item.rate}</Text>
                    <Text style={[styles.tableCell, styles.amountCell]}>{item.amount}</Text>
                </View>
            ))}

            <View style={styles.divider} />

            <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>Total Expected Earnings</Text>
                <Text style={styles.totalValue}>{totalAmount}</Text>
            </View>

            <View style={styles.footer}>
                <Text style={styles.footerText}>
                    This is a digitally generated invoice reflecting the mock amounts based on standard market rates.
                </Text>
                <Text style={styles.footerBrand}>The KABADI Man - India's Scrap Collection App</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.lg,
        padding: theme.spacing.xl,
        borderWidth: 1,
        borderColor: theme.colors.border,
        ...theme.shadows.sm,
    },
    header: {
        alignItems: 'center',
        marginBottom: theme.spacing.xl,
    },
    brandTitle: {
        fontSize: theme.typography.sizes.xl,
        fontWeight: '900',
        color: theme.colors.primary,
        marginTop: theme.spacing.sm,
        letterSpacing: 1,
    },
    invoiceTag: {
        fontSize: theme.typography.sizes.xs,
        fontWeight: 'bold',
        color: theme.colors.textSecondary,
        letterSpacing: 2,
        marginTop: 4,
    },
    metaDataRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: theme.spacing.lg,
    },
    metaLabel: {
        fontSize: theme.typography.sizes.xs,
        color: theme.colors.textSecondary,
        marginBottom: 2,
        textTransform: 'uppercase',
    },
    metaValue: {
        fontSize: theme.typography.sizes.sm,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    divider: {
        height: 1,
        backgroundColor: theme.colors.border,
        borderStyle: 'dashed',
        borderWidth: 1,
        borderColor: theme.colors.border,
        marginVertical: theme.spacing.md,
    },
    tableHeader: {
        flexDirection: 'row',
        paddingBottom: theme.spacing.sm,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
        marginBottom: theme.spacing.sm,
    },
    tableCol: {
        flex: 1,
        fontSize: theme.typography.sizes.xs,
        fontWeight: 'bold',
        color: theme.colors.textSecondary,
        textTransform: 'uppercase',
    },
    tableRow: {
        flexDirection: 'row',
        paddingVertical: theme.spacing.sm,
    },
    tableCell: {
        flex: 1,
        fontSize: theme.typography.sizes.sm,
        color: theme.colors.text,
    },
    amountCell: {
        textAlign: 'right',
        fontWeight: '600',
        color: theme.colors.text,
    },
    totalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: theme.spacing.sm,
        marginBottom: theme.spacing.xl,
    },
    totalLabel: {
        fontSize: theme.typography.sizes.md,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    totalValue: {
        fontSize: theme.typography.sizes.xl,
        fontWeight: '900',
        color: theme.colors.primary,
    },
    footer: {
        alignItems: 'center',
        paddingTop: theme.spacing.md,
    },
    footerText: {
        fontSize: 10,
        color: theme.colors.textSecondary,
        textAlign: 'center',
        lineHeight: 14,
        marginBottom: theme.spacing.md,
    },
    footerBrand: {
        fontSize: 10,
        fontWeight: 'bold',
        color: theme.colors.primary,
        textAlign: 'center',
    }
});
