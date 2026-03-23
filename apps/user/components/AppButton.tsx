import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useCallback, useRef } from 'react';
import { ActivityIndicator, Animated, StyleSheet, Text, TextStyle, TouchableOpacity, View, ViewStyle } from 'react-native';
import { theme } from '../utils/theme';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface AppButtonProps {
    title: string;
    onPress: () => void;
    style?: ViewStyle;
    textStyle?: TextStyle;
    disabled?: boolean;
    loading?: boolean;
    variant?: ButtonVariant;
    size?: ButtonSize;
    icon?: keyof typeof Ionicons.glyphMap;
    iconPosition?: 'left' | 'right';
    fullWidth?: boolean;
}

const sizeConfig = {
    sm: { paddingV: 10, paddingH: 18, fontSize: theme.typography.sizes.sm, iconSize: 16, minHeight: 38, radius: 12 },
    md: { paddingV: 14, paddingH: 24, fontSize: theme.typography.sizes.md, iconSize: 18, minHeight: 48, radius: 14 },
    lg: { paddingV: 16, paddingH: 32, fontSize: theme.typography.sizes.lg, iconSize: 20, minHeight: 56, radius: 16 },
};

export const AppButton = ({
    title,
    onPress,
    style,
    textStyle,
    disabled = false,
    loading = false,
    variant = 'primary',
    size = 'md',
    icon,
    iconPosition = 'left',
    fullWidth = false,
}: AppButtonProps) => {
    const scale = useRef(new Animated.Value(1)).current;

    const handlePressIn = useCallback(() => {
        Animated.spring(scale, {
            toValue: 0.97,
            useNativeDriver: true,
            ...theme.animation.spring,
        }).start();
    }, [scale]);

    const handlePressOut = useCallback(() => {
        Animated.spring(scale, {
            toValue: 1,
            useNativeDriver: true,
            ...theme.animation.spring,
        }).start();
    }, [scale]);

    const config = sizeConfig[size];
    const isGradient = variant === 'primary' || variant === 'danger';
    const gradientColors = variant === 'danger' ? theme.gradients.danger : theme.gradients.primary;

    const getVariantStyle = (): ViewStyle => {
        switch (variant) {
            case 'secondary':
                return { backgroundColor: theme.colors.primaryLight };
            case 'outline':
                return { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: theme.colors.primary };
            case 'ghost':
                return { backgroundColor: 'transparent' };
            case 'danger':
            case 'primary':
            default:
                return {};
        }
    };

    const getTextColor = (): string => {
        switch (variant) {
            case 'secondary':
            case 'outline':
            case 'ghost':
                return theme.colors.primary;
            case 'danger':
            case 'primary':
            default:
                return theme.colors.white;
        }
    };

    const textColor = getTextColor();

    const content = (
        <View style={styles.contentRow}>
            {icon && iconPosition === 'left' && !loading && (
                <Ionicons name={icon} size={config.iconSize} color={textColor} style={styles.iconLeft} />
            )}
            {loading ? (
                <ActivityIndicator color={textColor} size="small" />
            ) : (
                <Text style={[
                    styles.text,
                    { fontSize: config.fontSize, color: textColor },
                    textStyle,
                ]}>
                    {title}
                </Text>
            )}
            {icon && iconPosition === 'right' && !loading && (
                <Ionicons name={icon} size={config.iconSize} color={textColor} style={styles.iconRight} />
            )}
        </View>
    );

    const buttonBaseStyle: ViewStyle = {
        paddingVertical: config.paddingV,
        paddingHorizontal: config.paddingH,
        minHeight: config.minHeight,
        borderRadius: config.radius,
        ...(fullWidth ? { width: '100%' } : {}),
    };

    return (
        <Animated.View style={[{ transform: [{ scale }] }, fullWidth && { width: '100%' }]}>
            <TouchableOpacity
                onPress={onPress}
                disabled={disabled || loading}
                activeOpacity={0.85}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                style={[fullWidth && { width: '100%' }]}
            >
                {isGradient ? (
                    <LinearGradient
                        colors={gradientColors as any}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={[
                            styles.button,
                            buttonBaseStyle,
                            disabled && styles.disabled,
                            style,
                        ]}
                    >
                        {content}
                    </LinearGradient>
                ) : (
                    <View style={[
                        styles.button,
                        buttonBaseStyle,
                        getVariantStyle(),
                        disabled && styles.disabled,
                        style,
                    ]}>
                        {content}
                    </View>
                )}
            </TouchableOpacity>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    button: {
        alignItems: 'center',
        justifyContent: 'center',
        ...(theme.shadows.md as any),
    },
    contentRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        fontWeight: '700',
        letterSpacing: 0.3,
    },
    iconLeft: {
        marginRight: 8,
    },
    iconRight: {
        marginLeft: 8,
    },
    disabled: {
        opacity: 0.5,
    },
});
