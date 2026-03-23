import { Ionicons } from '@expo/vector-icons';
import React, { useRef } from 'react';
import { Animated, StyleSheet, TouchableOpacity, View } from 'react-native';
import { theme } from '../utils/theme';

interface RatingStarsProps {
    rating: number;
    onChange: (rating: number) => void;
    size?: number;
    disabled?: boolean;
}

export const RatingStars = ({ rating, onChange, size = 36, disabled = false }: RatingStarsProps) => {
    const scales = [
        useRef(new Animated.Value(1)).current,
        useRef(new Animated.Value(1)).current,
        useRef(new Animated.Value(1)).current,
        useRef(new Animated.Value(1)).current,
        useRef(new Animated.Value(1)).current,
    ];

    const handlePress = (star: number) => {
        if (disabled) return;
        const scale = scales[star - 1];
        Animated.sequence([
            Animated.spring(scale, {
                toValue: 1.15,
                useNativeDriver: true,
            }),
            Animated.spring(scale, {
                toValue: 1,
                useNativeDriver: true,
            }),
        ]).start();
        onChange(star);
    };

    return (
        <View style={styles.container}>
            {[1, 2, 3, 4, 5].map((star) => (
                <TouchableOpacity
                    key={star}
                    activeOpacity={0.7}
                    disabled={disabled}
                    onPress={() => handlePress(star)}
                    style={styles.starBtn}
                >
                    <Animated.View style={{ transform: [{ scale: scales[star - 1] }] }}>
                        <Ionicons
                            name={star <= rating ? 'star' : 'star-outline'}
                            size={size}
                            color={star <= rating ? theme.colors.accent : theme.colors.border}
                        />
                    </Animated.View>
                </TouchableOpacity>
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: theme.spacing.sm,
    },
    starBtn: {
        padding: theme.spacing.xs,
    }
});
