import React from 'react';
import { StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '../utils/theme';
import { AnimatedPressable } from './AnimatedPressable';

interface GradientCardProps {
    children: React.ReactNode;
    colors?: readonly [string, string, ...string[]];
    onPress?: () => void;
    style?: StyleProp<ViewStyle>;
    start?: { x: number; y: number };
    end?: { x: number; y: number };
}

export function GradientCard({
    children,
    colors = theme.gradients.primary as any,
    onPress,
    style,
    start = { x: 0, y: 0 },
    end = { x: 1, y: 1 },
}: GradientCardProps) {
    const content = (
        <LinearGradient
            colors={colors as any}
            start={start}
            end={end}
            style={[styles.card, style]}
        >
            {children}
        </LinearGradient>
    );

    if (onPress) {
        return (
            <AnimatedPressable onPress={onPress} style={styles.wrapper}>
                {content}
            </AnimatedPressable>
        );
    }

    return content;
}

const styles = StyleSheet.create({
    wrapper: {
        borderRadius: theme.borderRadius.xl,
        ...(theme.shadows.glow as any),
    },
    card: {
        borderRadius: theme.borderRadius.xl,
        padding: theme.layout.cardPadding + 4,
        overflow: 'hidden',
    },
});
