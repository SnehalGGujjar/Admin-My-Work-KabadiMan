import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, ActivityIndicator } from 'react-native';
import { AppHeader } from '../components/AppHeader';
import { ScreenContainer } from '../components/ScreenContainer';
import { theme } from '../utils/theme';
import { apiClient } from '../services/apiClient';

const categoryColors: Record<string, string> = {
    plastic: theme.colors.scrapPlastic,
    metal: theme.colors.scrapMetal,
    paper: theme.colors.scrapPaper,
    'e-waste': theme.colors.scrapEwaste,
    other: theme.colors.scrapOther,
    newspaper: theme.colors.scrapPaper,
    cardboard: theme.colors.scrapPaper,
    glass: theme.colors.scrapOther,
};

type PriceItem = {
    id: number;
    name: string;
    price_type: string;
    user_price: number;
    user_price_min: number | null;
    user_price_max: number | null;
};

type Category = {
    category_id: number;
    category: string;
    items: PriceItem[];
};

export default function PricingScreen() {
    const [prices, setPrices] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadPrices();
    }, []);

    const loadPrices = async () => {
        try {
            const data = await apiClient('/api/pricing/user/');
            if (data && Array.isArray(data)) {
                setPrices(data);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const formatPrice = (item: PriceItem) => {
        if (item.price_type === 'range') {
            return `₹${item.user_price_min}-₹${item.user_price_max}`;
        }
        return `₹${item.user_price}`;
    };

    const getUnitText = (type: string) => {
        if (type === 'kg') return '/kg';
        if (type === 'piece') return '/pc';
        return '';
    };

    return (
        <>
            <AppHeader title="Pricing Rates" showBack />
            <ScreenContainer scrollable contentContainerStyle={styles.container}>
                <View style={styles.infoBox}>
                    <Ionicons name="information-circle" size={20} color={theme.colors.primary} />
                    <Text style={styles.infoText}>
                        Current market rates. Prices may vary by location.
                    </Text>
                </View>

                {loading ? (
                    <ActivityIndicator size="large" color={theme.colors.primary} style={{ marginTop: 40 }} />
                ) : prices.length === 0 ? (
                    <Text style={{ textAlign: 'center', marginTop: 40, color: theme.colors.textSecondary }}>No pricing available.</Text>
                ) : (
                    prices.map((cat) => {
                        const accent = categoryColors[cat.category.toLowerCase()] || theme.colors.primary;
                        return (
                            <View key={cat.category_id} style={styles.categoryCard}>
                                <View style={[styles.accentStrip, { backgroundColor: accent }]} />
                                <View style={styles.categoryHeader}>
                                    <View style={[styles.dot, { backgroundColor: accent }]} />
                                    <Text style={styles.categoryTitle}>{cat.category}</Text>
                                </View>
                                <View style={styles.list}>
                                    {cat.items.map((type, idx) => (
                                        <View key={type.id} style={[
                                            styles.itemRow,
                                            idx < cat.items.length - 1 && styles.itemBorder,
                                        ]}>
                                            <Text style={styles.itemName}>{type.name}</Text>
                                            <View style={styles.priceWrap}>
                                                <Text style={[styles.price, { color: accent }]}>{formatPrice(type)}</Text>
                                                <Text style={styles.unit}>{getUnitText(type.price_type)}</Text>
                                            </View>
                                        </View>
                                    ))}
                                </View>
                            </View>
                        );
                    })
                )}

                <View style={{ height: theme.spacing.xxl }} />
            </ScreenContainer>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: theme.layout.screenPadding,
    },
    infoBox: {
        flexDirection: 'row',
        backgroundColor: theme.colors.primaryLight,
        borderRadius: theme.borderRadius.md,
        padding: theme.spacing.md,
        marginBottom: theme.layout.sectionGap,
        alignItems: 'flex-start',
        gap: theme.spacing.sm,
    },
    infoText: {
        flex: 1,
        fontSize: theme.typography.sizes.sm,
        color: theme.colors.text,
        lineHeight: 20,
    },
    categoryCard: {
        marginBottom: theme.spacing.lg,
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.lg,
        overflow: 'hidden',
        ...(theme.shadows.md as any),
    },
    accentStrip: {
        height: 4,
    },
    categoryHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: theme.layout.cardPadding,
        paddingBottom: theme.spacing.sm,
        gap: theme.spacing.sm,
    },
    dot: {
        width: 10,
        height: 10,
        borderRadius: 5,
    },
    categoryTitle: {
        fontSize: theme.typography.sizes.lg,
        fontWeight: '700',
        color: theme.colors.text,
    },
    list: {
        paddingHorizontal: theme.layout.cardPadding,
        paddingBottom: theme.spacing.md,
    },
    itemRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: theme.spacing.md,
    },
    itemBorder: {
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.divider,
    },
    itemName: {
        fontSize: theme.typography.sizes.md,
        color: theme.colors.text,
        fontWeight: '500',
        flex: 1,
    },
    priceWrap: {
        flexDirection: 'row',
        alignItems: 'baseline',
    },
    price: {
        fontSize: theme.typography.sizes.lg,
        fontWeight: '800',
    },
    unit: {
        fontSize: theme.typography.sizes.sm,
        color: theme.colors.textSecondary,
        marginLeft: 2,
    },
});
