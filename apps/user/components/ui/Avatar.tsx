import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { theme } from '../../utils/theme';

interface AvatarProps {
    name: string;
    size?: 'sm' | 'md' | 'lg';
    showRing?: boolean;
    style?: ViewStyle;
}

const sizeMap = { sm: 36, md: 48, lg: 64 };
const fontMap = { sm: 14, md: 18, lg: 26 };

export const Avatar = ({ name, size = 'md', showRing = false, style }: AvatarProps) => {
    const dimension = sizeMap[size];
    const fontSize = fontMap[size];
    const initials = name
        .split(' ')
        .slice(0, 2)
        .map(p => p.charAt(0).toUpperCase())
        .join('');

    return (
        <View style={[showRing && styles.ring, showRing && { borderRadius: dimension / 2 + 4, padding: 3 }, style]}>
            <LinearGradient
                colors={theme.gradients.primary as any}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[
                    styles.avatar,
                    { width: dimension, height: dimension, borderRadius: dimension / 2 },
                ]}
            >
                <Text style={[styles.text, { fontSize }]}>{initials}</Text>
            </LinearGradient>
        </View>
    );
};

const styles = StyleSheet.create({
    ring: {
        borderWidth: 2,
        borderColor: theme.colors.accent,
    },
    avatar: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        color: theme.colors.white,
        fontWeight: '700',
    },
});
