import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useRef } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { theme } from '../utils/theme';

interface ScrapCardProps {
    id: string;
    title: string;
    subtitle?: string;
    icon?: keyof typeof Ionicons.glyphMap;
    color?: string;
    gradientColors?: [string, string];
}

const categoryGradients: Record<string, [string, string]> = {
    plastic: ['#2196F3', '#42A5F5'],
    metal: ['#FF6D00', '#FFA040'],
    paper: ['#66BB6A', '#81C784'],
    'e-waste': ['#AB47BC', '#CE93D8'],
    other: ['#78909C', '#90A4AE'],
};

export const ScrapCard = ({
    id,
    title,
    subtitle,
    icon = 'trash-outline',
    color = theme.colors.primary,
    gradientColors,
}: ScrapCardProps) => {
    const router = useRouter();
    const scale = useRef(new Animated.Value(1)).current;
    const gradient = gradientColors || categoryGradients[id] || theme.gradients.primary;

    const handlePressIn = () => {
        Animated.spring(scale, {
            toValue: 0.95,
            useNativeDriver: true,
            ...theme.animation.spring,
        }).start();
    };

    const handlePressOut = () => {
        Animated.spring(scale, {
            toValue: 1,
            useNativeDriver: true,
            ...theme.animation.spring,
        }).start();
    };

    const handlePress = () => {
        router.push(`/scrap/${id}` as any);
    };

    return (
        <Animated.View style={[styles.cardWrapper, { transform: [{ scale }] }]}>
            <TouchableOpacity
                style={styles.card}
                activeOpacity={0.9}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                onPress={handlePress}
            >
                <LinearGradient
                    colors={gradient as any}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.iconArea}
                >
                    <Ionicons name={icon} size={40} color="rgba(255,255,255,0.9)" />
                    {/* Decorative circle */}
                    <View style={styles.decorCircle} />
                </LinearGradient>

                <View style={styles.content}>
                    <Text style={styles.title} numberOfLines={1}>{title}</Text>
                    {subtitle && (
                        <Text style={styles.subtitle} numberOfLines={2}>{subtitle}</Text>
                    )}
                </View>

                <View style={styles.arrow}>
                    <Ionicons name="chevron-forward" size={16} color={theme.colors.textTertiary} />
                </View>
            </TouchableOpacity>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    cardWrapper: {
        borderRadius: theme.borderRadius.lg,
    },
    card: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.lg,
        overflow: 'hidden',
        ...(theme.shadows.md as any),
    },
    iconArea: {
        height: 110,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
    },
    decorCircle: {
        position: 'absolute',
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: 'rgba(255,255,255,0.1)',
        top: -20,
        right: -15,
    },
    content: {
        padding: theme.spacing.md,
    },
    title: {
        fontSize: theme.typography.sizes.md,
        fontWeight: '700',
        color: theme.colors.text,
        marginBottom: 2,
    },
    subtitle: {
        fontSize: theme.typography.sizes.xs,
        color: theme.colors.textSecondary,
        lineHeight: 16,
    },
    arrow: {
        position: 'absolute',
        bottom: theme.spacing.md,
        right: theme.spacing.md,
    },
});
