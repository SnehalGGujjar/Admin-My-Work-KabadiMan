import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { theme } from '../utils/theme';

interface HeroBannerProps {
    title: string;
    subtitle: string;
}

export const HeroBanner = ({ title, subtitle }: HeroBannerProps) => {
    const floatAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(floatAnim, {
                    toValue: 1,
                    duration: 3000,
                    useNativeDriver: true,
                }),
                Animated.timing(floatAnim, {
                    toValue: 0,
                    duration: 3000,
                    useNativeDriver: true,
                }),
            ])
        ).start();
    }, [floatAnim]);

    const translateY = floatAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [0, -8],
    });

    return (
        <LinearGradient
            colors={theme.gradients.primary as any}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.container}
        >
            <View style={styles.content}>
                <Text style={styles.title}>{title}</Text>
                <Text style={styles.subtitle}>{subtitle}</Text>
            </View>
            <Animated.View style={[
                styles.iconContainer,
                { transform: [{ translateY }] },
            ]}>
                <Ionicons name="leaf" size={80} color="rgba(255,255,255,0.15)" />
            </Animated.View>
            <View style={styles.circle1} />
            <View style={styles.circle2} />
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: {
        borderRadius: theme.borderRadius.lg,
        padding: theme.layout.screenPadding,
        flexDirection: 'row',
        alignItems: 'center',
        overflow: 'hidden',
        marginVertical: theme.spacing.sm,
        minHeight: 120,
    },
    content: {
        flex: 1,
        zIndex: 2,
    },
    title: {
        fontSize: theme.typography.sizes.xl,
        fontWeight: '800',
        color: theme.colors.white,
        marginBottom: theme.spacing.sm,
        letterSpacing: -0.3,
    },
    subtitle: {
        fontSize: theme.typography.sizes.sm,
        color: 'rgba(255,255,255,0.85)',
        lineHeight: 20,
    },
    iconContainer: {
        position: 'absolute',
        right: -10,
        bottom: -10,
        zIndex: 1,
    },
    circle1: {
        position: 'absolute',
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: 'rgba(255,255,255,0.06)',
        top: -25,
        right: -15,
    },
    circle2: {
        position: 'absolute',
        width: 70,
        height: 70,
        borderRadius: 35,
        backgroundColor: 'rgba(255,255,255,0.04)',
        bottom: -15,
        left: 30,
    },
});
