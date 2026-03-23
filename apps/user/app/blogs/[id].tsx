import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AppHeader } from '../../components/AppHeader';
import { ScreenContainer } from '../../components/ScreenContainer';
import { theme } from '../../utils/theme';

export default function BlogScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();

    let title = 'Recycling Education';
    let content = 'Learn more about recycling and preserving the environment with our comprehensive guidelines.';

    if (id === 'plastic') {
        title = 'Plastic Recycling';
        content = 'Plastic recycling helps save millions of marine animals every year by preventing ocean pollution. Only specific grades of plastic are easily recyclable, make sure to wash containers before submission.';
    } else if (id === 'paper') {
        title = 'Paper Recycling';
        content = 'Recycling paper conserves trees and saves thousands of gallons of water per ton of paper produced. Keep paper dry and free of food grease.';
    } else if (id === 'metal') {
        title = 'Metal Recycling';
        content = 'Metal can be recycled an infinite number of times without losing its quality or properties. Ensure cans are crushed to save space.';
    }

    return (
        <>
            <AppHeader title={title} showBack />
            <ScreenContainer scrollable contentContainerStyle={styles.container}>
                <View style={styles.card}>
                    <Text style={styles.paragraph}>{content}</Text>
                </View>
            </ScreenContainer>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: theme.spacing.lg,
    },
    card: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.md,
        padding: theme.spacing.md,
        ...theme.shadows.sm,
    },
    paragraph: {
        fontSize: theme.typography.sizes.md,
        color: theme.colors.text,
        lineHeight: 24,
    }
});
