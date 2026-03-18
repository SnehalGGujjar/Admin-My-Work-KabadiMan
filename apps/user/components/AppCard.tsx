import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View, ViewStyle } from 'react-native';
import { theme } from '../utils/theme';

type CardVariant = 'elevated' | 'outlined' | 'filled' | 'flat';

interface AppCardProps {
    children: React.ReactNode;
    style?: ViewStyle;
    variant?: CardVariant;
    gradientAccent?: boolean;
    animated?: boolean;
    delay?: number;
}

export const AppCard = ({
    children,
    style,
    variant = 'elevated',
    gradientAccent = false,
    animated = true,
    delay = 0,
}: AppCardProps) => {
    const opacity = useRef(new Animated.Value(animated ? 0 : 1)).current;
    const translateY = useRef(new Animated.Value(animated ? 10 : 0)).current;

    useEffect(() => {
        if (!animated) return;
        const timer = setTimeout(() => {
            Animated.parallel([
                Animated.timing(opacity, {
                    toValue: 1,
                    duration: theme.animation.normal,
                    useNativeDriver: true,
                }),
                Animated.timing(translateY, {
                    toValue: 0,
                    duration: theme.animation.normal,
                    useNativeDriver: true,
                }),
            ]).start();
        }, delay);
        return () => clearTimeout(timer);
    }, [animated, delay, opacity, translateY]);

    const getVariantStyle = (): ViewStyle => {
        switch (variant) {
            case 'outlined':
                return {
                    backgroundColor: theme.colors.surface,
                    borderWidth: 1,
                    borderColor: theme.colors.border,
                };
            case 'filled':
                return {
                    backgroundColor: theme.colors.primaryLight,
                    borderWidth: 0,
                };
            case 'flat':
                return {
                    backgroundColor: theme.colors.surface,
                };
            case 'elevated':
            default:
                return {
                    backgroundColor: theme.colors.surface,
                    ...(theme.shadows.md as any),
                };
        }
    };

    return (
        <Animated.View
            style={[
                styles.card,
                getVariantStyle(),
                {
                    opacity,
                    transform: [{ translateY }],
                },
                style,
            ]}
        >
            {gradientAccent && (
                <LinearGradient
                    colors={theme.gradients.primary as any}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.gradientStrip}
                />
            )}
            {children}
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    card: {
        borderRadius: theme.borderRadius.lg,
        padding: theme.layout.cardPadding,
        marginVertical: theme.spacing.sm,
        overflow: 'hidden',
    },
    gradientStrip: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 3,
        borderTopLeftRadius: theme.borderRadius.lg,
        borderTopRightRadius: theme.borderRadius.lg,
    },
});
