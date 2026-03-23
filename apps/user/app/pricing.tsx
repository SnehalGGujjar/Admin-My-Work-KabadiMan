import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AppHeader } from '../components/AppHeader';
import { ScreenContainer } from '../components/ScreenContainer';
import { scrapData } from '../data/scrapData';
import { theme } from '../utils/theme';

const categoryColors: Record<string, string> = {
    plastic: theme.colors.scrapPlastic,
    metal: theme.colors.scrapMetal,
    paper: theme.colors.scrapPaper,
    'e-waste': theme.colors.scrapEwaste,
    other: theme.colors.scrapOther,
};

export default function PricingScreen() {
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

                {Object.entries(scrapData).map(([key, data]) => {
                    const accent = categoryColors[key] || theme.colors.primary;
                    return (
                        <View key={key} style={styles.categoryCard}>
                            <View style={[styles.accentStrip, { backgroundColor: accent }]} />
                            <View style={styles.categoryHeader}>
                                <View style={[styles.dot, { backgroundColor: accent }]} />
                                <Text style={styles.categoryTitle}>{data.title}</Text>
                            </View>
                            <View style={styles.list}>
                                {data.types.map((type, idx) => (
                                    <View key={type.id} style={[
                                        styles.itemRow,
                                        idx < data.types.length - 1 && styles.itemBorder,
                                    ]}>
                                        <Text style={styles.itemName}>{type.name}</Text>
                                        <View style={styles.priceWrap}>
                                            <Text style={[styles.price, { color: accent }]}>{type.price}</Text>
                                            <Text style={styles.unit}>/{type.unit}</Text>
                                        </View>
                                    </View>
                                ))}
                            </View>
                        </View>
                    );
                })}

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
