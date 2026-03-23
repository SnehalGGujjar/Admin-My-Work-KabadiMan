import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View, ViewStyle } from 'react-native';
import { theme } from '../../utils/theme';

interface SectionHeaderProps {
    title: string;
    actionLabel?: string;
    onAction?: () => void;
    style?: ViewStyle;
}

export const SectionHeader = ({ title, actionLabel, onAction, style }: SectionHeaderProps) => (
    <View style={[styles.container, style]}>
        <Text style={styles.title}>{title}</Text>
        {actionLabel && onAction && (
            <TouchableOpacity onPress={onAction} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                <Text style={styles.action}>{actionLabel}</Text>
            </TouchableOpacity>
        )}
    </View>
);

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: theme.spacing.md,
        marginTop: theme.spacing.sm,
    },
    title: {
        fontSize: theme.typography.sizes.lg,
        fontWeight: '700',
        color: theme.colors.text,
        letterSpacing: -0.2,
    },
    action: {
        fontSize: theme.typography.sizes.sm,
        fontWeight: '600',
        color: theme.colors.primary,
    },
});
