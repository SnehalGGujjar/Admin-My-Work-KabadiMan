import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { AppHeader } from '../../components/AppHeader';
import { ScreenContainer } from '../../components/ScreenContainer';
import { theme } from '../../utils/theme';

export default function PickupScreen() {
    const { action } = useLocalSearchParams<{ action: string }>();

    let title = 'Pickup Services';
    let content = 'Manage your scrap pickups here.';

    if (action === 'create') {
        title = 'Schedule Pickup';
        content = 'Select your scrap types and schedule a convenient doorstep pickup.';
    } else if (action === 'current') {
        title = 'Current Order';
        content = 'You have no active orders at the moment. Schedule a new pickup to get started!';
    }

    return (
        <>
            <AppHeader title={title} showBack />
            <ScreenContainer scrollable contentContainerStyle={styles.container}>
                <Text style={styles.placeholderText}>{content}</Text>
            </ScreenContainer>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: theme.spacing.lg,
    },
    placeholderText: {
        fontSize: theme.typography.sizes.md,
        color: theme.colors.textSecondary,
        textAlign: 'center',
        marginTop: theme.spacing.xl,
        lineHeight: 24,
    }
});
