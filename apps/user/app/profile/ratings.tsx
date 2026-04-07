import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { AppHeader } from '../../components/AppHeader';
import { ScreenContainer } from '../../components/ScreenContainer';
import { SectionCard } from '../../components/SectionCard';
import { theme } from '../../utils/theme';

export default function RatingsScreen() {
    const { t } = useTranslation();

    return (
        <>
            <AppHeader title={t('ratings')} showBack />
            <ScreenContainer scrollable contentContainerStyle={styles.container}>
                <SectionCard
                    icon="star-outline"
                    title={t('ratingHowToGive')}
                    description={t('ratingHowToGiveDesc')}
                />
                <SectionCard
                    icon="heart-outline"
                    title={t('ratingWhyMatters')}
                    description={t('ratingWhyMattersDesc')}
                />
                <SectionCard
                    icon="calculator-outline"
                    title={t('ratingHowCalculated')}
                    description={t('ratingHowCalculatedDesc')}
                />
                <SectionCard
                    icon="trending-up-outline"
                    title={t('ratingTipsHigh')}
                    description={t('ratingTipsHighDesc')}
                />
                <SectionCard
                    icon="arrow-up-circle-outline"
                    title={t('ratingHowImprove')}
                    description={t('ratingHowImproveDesc')}
                />
                <View style={{ height: theme.spacing.xxl }} />
            </ScreenContainer>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: theme.layout.screenPadding,
    },
});
