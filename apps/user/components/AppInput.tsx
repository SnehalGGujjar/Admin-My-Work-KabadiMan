import { Ionicons } from '@expo/vector-icons';
import React, { useRef, useState } from 'react';
import { Animated, StyleSheet, Text, TextInput, TextInputProps, View, ViewStyle } from 'react-native';
import { theme } from '../utils/theme';

interface AppInputProps extends TextInputProps {
    label?: string;
    error?: string;
    leftIcon?: keyof typeof Ionicons.glyphMap;
    containerStyle?: ViewStyle;
}

export const AppInput = ({
    label,
    error,
    leftIcon,
    style,
    containerStyle,
    onFocus,
    onBlur,
    ...props
}: AppInputProps) => {
    const [isFocused, setIsFocused] = useState(false);
    const borderColor = useRef(new Animated.Value(0)).current;

    const handleFocus = (e: any) => {
        setIsFocused(true);
        Animated.timing(borderColor, {
            toValue: 1,
            duration: theme.animation.fast,
            useNativeDriver: false,
        }).start();
        onFocus?.(e);
    };

    const handleBlur = (e: any) => {
        setIsFocused(false);
        Animated.timing(borderColor, {
            toValue: 0,
            duration: theme.animation.fast,
            useNativeDriver: false,
        }).start();
        onBlur?.(e);
    };

    const animatedBorderColor = borderColor.interpolate({
        inputRange: [0, 1],
        outputRange: [theme.colors.border, theme.colors.primary],
    });

    const animatedBg = borderColor.interpolate({
        inputRange: [0, 1],
        outputRange: [theme.colors.surface, theme.colors.primaryLight],
    });

    return (
        <View style={[styles.container, containerStyle]}>
            {label ? (
                <Text style={[
                    styles.label,
                    isFocused && styles.labelFocused,
                ]}>
                    {label}
                </Text>
            ) : null}
            <Animated.View style={[
                styles.inputWrapper,
                {
                    borderColor: error ? theme.colors.error : animatedBorderColor,
                    backgroundColor: error ? theme.colors.errorLight : animatedBg,
                },
            ]}>
                {leftIcon && (
                    <View style={styles.iconContainer}>
                        <Ionicons
                            name={leftIcon}
                            size={20}
                            color={isFocused ? theme.colors.primary : theme.colors.textSecondary}
                        />
                    </View>
                )}
                <TextInput
                    style={[
                        styles.input,
                        leftIcon && styles.inputWithIcon,
                        style,
                    ]}
                    placeholderTextColor={theme.colors.textTertiary}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    {...props}
                />
            </Animated.View>
            {error ? (
                <View style={styles.errorRow}>
                    <Ionicons name="alert-circle" size={14} color={theme.colors.error} />
                    <Text style={styles.errorText}>{error}</Text>
                </View>
            ) : null}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginVertical: theme.spacing.sm,
        width: '100%',
    },
    label: {
        fontSize: theme.typography.sizes.sm,
        color: theme.colors.textSecondary,
        marginBottom: theme.spacing.sm,
        fontWeight: '600',
        letterSpacing: 0.2,
    },
    labelFocused: {
        color: theme.colors.primary,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1.5,
        borderRadius: theme.borderRadius.md,
        overflow: 'hidden',
    },
    iconContainer: {
        paddingLeft: theme.spacing.lg,
    },
    input: {
        flex: 1,
        paddingHorizontal: theme.spacing.lg,
        paddingVertical: theme.spacing.md + 2,
        fontSize: theme.typography.sizes.md,
        color: theme.colors.text,
        fontWeight: '500',
    },
    inputWithIcon: {
        paddingLeft: theme.spacing.sm,
    },
    errorRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: theme.spacing.xs,
        paddingHorizontal: theme.spacing.xs,
    },
    errorText: {
        color: theme.colors.error,
        fontSize: theme.typography.sizes.xs,
        marginLeft: theme.spacing.xs,
        fontWeight: '500',
    },
});
