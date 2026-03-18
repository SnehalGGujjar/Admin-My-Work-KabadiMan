import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View, ViewStyle } from 'react-native';
import { theme } from '../../utils/theme';

interface SkeletonLoaderProps {
    width?: number | string;
    height?: number;
    borderRadius?: number;
    style?: ViewStyle;
}

export const SkeletonLoader = ({
    width = '100%',
    height = 20,
    borderRadius = theme.borderRadius.sm,
    style,
}: SkeletonLoaderProps) => {
    const opacity = useRef(new Animated.Value(0.3)).current;

    useEffect(() => {
        const animation = Animated.loop(
            Animated.sequence([
                Animated.timing(opacity, {
                    toValue: 0.7,
                    duration: 800,
                    useNativeDriver: true,
                }),
                Animated.timing(opacity, {
                    toValue: 0.3,
                    duration: 800,
                    useNativeDriver: true,
                }),
            ])
        );
        animation.start();
        return () => animation.stop();
    }, [opacity]);

    return (
        <Animated.View
            style={[
                styles.skeleton,
                {
                    width: width as any,
                    height,
                    borderRadius,
                    opacity,
                },
                style,
            ]}
        />
    );
};

export const SkeletonCard = () => (
    <View style={styles.card}>
        <View style={styles.cardHeader}>
            <SkeletonLoader width={120} height={16} />
            <SkeletonLoader width={80} height={24} borderRadius={12} />
        </View>
        <SkeletonLoader width="100%" height={1} style={{ marginVertical: 12 }} />
        <SkeletonLoader width="70%" height={14} />
        <SkeletonLoader width="50%" height={14} style={{ marginTop: 8 }} />
    </View>
);

const styles = StyleSheet.create({
    skeleton: {
        backgroundColor: theme.colors.border,
    },
    card: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.lg,
        padding: theme.spacing.lg,
        marginVertical: theme.spacing.sm,
        ...(theme.shadows.sm as any),
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: theme.spacing.sm,
    },
});
