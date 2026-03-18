import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { theme } from '../../utils/theme';

interface DividerProps {
    label?: string;
    style?: ViewStyle;
}

export const Divider = ({ label, style }: DividerProps) => {
    if (!label) {
        return <View style={[styles.line, style]} />;
    }

    return (
        <View style={[styles.container, style]}>
            <View style={styles.lineHalf} />
            <Text style={styles.label}>{label}</Text>
            <View style={styles.lineHalf} />
        </View>
    );
};

const styles = StyleSheet.create({
    line: {
        height: 1,
        backgroundColor: theme.colors.divider,
        marginVertical: theme.spacing.md,
    },
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: theme.spacing.md,
    },
    lineHalf: {
        flex: 1,
        height: 1,
        backgroundColor: theme.colors.divider,
    },
    label: {
        marginHorizontal: theme.spacing.md,
        fontSize: theme.typography.sizes.xs,
        color: theme.colors.textTertiary,
        fontWeight: '600',
        letterSpacing: 0.5,
        textTransform: 'uppercase',
    },
});
