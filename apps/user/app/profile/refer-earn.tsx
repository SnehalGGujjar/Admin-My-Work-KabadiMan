import React from 'react';
import { useTranslation } from 'react-i18next';
import { AppHeader } from '../../components/AppHeader';
import { EmptyState } from '../../components/EmptyState';
import { ScreenContainer } from '../../components/ScreenContainer';

export default function ReferEarnScreen() {
    const { t } = useTranslation();

    return (
        <>
            <AppHeader title={t('referAndEarn')} showBack />
            <ScreenContainer scrollable={false} contentContainerStyle={{ flex: 1, justifyContent: 'center' }}>
                <EmptyState
                    icon="gift-outline"
                    title={t('referEarnComingSoon')}
                    description={t('referEarnComingSoonDesc')}
                />
            </ScreenContainer>
        </>
    );
}
