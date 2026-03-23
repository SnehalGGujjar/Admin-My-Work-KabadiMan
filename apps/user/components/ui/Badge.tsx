import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { theme } from '../../utils/theme';

type BadgeVariant = 'success' | 'warning' | 'error' | 'info' | 'neutral' | 'primary';
type BadgeSize = 'sm' | 'md';

interface BadgeProps {
    label: string;
    variant?: BadgeVariant;
    size?: BadgeSize;
    style?: ViewStyle;
}

const variantColors: Record<BadgeVariant, { bg: string; text: string }> = {
    success: { bg: theme.colors.successLight, text: theme.colors.success },
    warning: { bg: theme.colors.warningLight, text: theme.colors.warning },
    error: { bg: theme.colors.errorLight, text: theme.colors.error },
    info: { bg: theme.colors.infoLight, text: theme.colors.info },
    neutral: { bg: theme.colors.borderLight, text: theme.colors.textSecondary },
    primary: { bg: theme.colors.primaryLight, text: theme.colors.primary },
};

export const Badge = ({ label, variant = 'primary', size = 'md', style }: BadgeProps) => {
    const colors = variantColors[variant];
    const isSmall = size === 'sm';

    return (
        <View style={[
            styles.badge,
            {
                backgroundColor: colors.bg,
                paddingHorizontal: isSmall ? 8 : 12,
                paddingVertical: isSmall ? 2 : 4,
            },
            style,
        ]}>
            <Text style={[
                styles.text,
                {
                    color: colors.text,
                    fontSize: isSmall ? 10 : theme.typography.sizes.xs,
                },
            ]}>
                {label}
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    badge: {
        borderRadius: theme.borderRadius.full,
        alignSelf: 'flex-start',
    },
    text: {
        fontWeight: '700',
    },
});
