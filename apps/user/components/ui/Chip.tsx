import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View, ViewStyle } from 'react-native';
import { theme } from '../../utils/theme';

interface ChipProps {
    label: string;
    color?: string;
    selected?: boolean;
    onPress?: () => void;
    style?: ViewStyle;
}

export const Chip = ({ label, color = theme.colors.primary, selected = false, onPress, style }: ChipProps) => {
    const bgColor = selected ? color + '18' : theme.colors.background;
    const textColor = selected ? color : theme.colors.textSecondary;
    const borderColor = selected ? color : theme.colors.border;

    const content = (
        <View style={[styles.chip, { backgroundColor: bgColor, borderColor }, style]}>
            <Text style={[styles.text, { color: textColor }]}>{label}</Text>
        </View>
    );

    if (onPress) {
        return (
            <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
                {content}
            </TouchableOpacity>
        );
    }
    return content;
};

const styles = StyleSheet.create({
    chip: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: theme.borderRadius.full,
        borderWidth: 1,
        alignSelf: 'flex-start',
    },
    text: {
        fontSize: theme.typography.sizes.xs,
        fontWeight: '600',
    },
});
