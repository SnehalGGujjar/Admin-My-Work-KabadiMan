import React from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';
import { ScrapCard } from '../../components/ScrapCard';
import { ScreenContainer } from '../../components/ScreenContainer';
import { Header } from '../../components/ui/Header';
import { scrapData } from '../../data/scrapData';
import { theme } from '../../utils/theme';

export default function ExploreScreen() {
    const { t } = useTranslation();

    const icons: Record<string, string> = {
        plastic: 'water-outline',
        metal: 'hardware-chip-outline',
        paper: 'newspaper-outline',
        'e-waste': 'laptop-outline',
        other: 'ellipsis-horizontal-circle-outline',
    };

    return (
        <>
            <Header title={t('explore')} />
            <ScreenContainer scrollable contentContainerStyle={styles.container}>
                <Text style={styles.title}>{t('knowMoreAboutKabadi')}</Text>
                <Text style={styles.subtitle}>
                    Learn about different types of scrap and how they impact our environment.
                </Text>

                <View style={styles.grid}>
                    {Object.entries(scrapData).map(([key, data]) => (
                        <View key={key} style={styles.gridItem}>
                            <ScrapCard
                                id={key}
                                title={data.title}
                                subtitle={data.subtitle}
                                icon={icons[key] as any || 'help-circle-outline'}
                            />
                        </View>
                    ))}
                </View>
            </ScreenContainer>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: theme.layout.screenPadding,
        paddingVertical: theme.layout.screenPadding,
    },
    title: {
        fontSize: theme.typography.sizes.xl,
        fontWeight: '800',
        color: theme.colors.text,
        marginBottom: theme.spacing.sm,
        letterSpacing: -0.3,
    },
    subtitle: {
        fontSize: theme.typography.sizes.md,
        color: theme.colors.textSecondary,
        lineHeight: 22,
        marginBottom: theme.layout.sectionGap,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        rowGap: theme.spacing.md,
    },
    gridItem: {
        width: '48%',
    },
});
