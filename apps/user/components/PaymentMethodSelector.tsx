import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AnimatedPressable } from './AnimatedPressable';
import { theme } from '../utils/theme';

export type PaymentMethod = 'donate' | 'upi' | 'bank_transfer' | 'cash';

interface PaymentMethodSelectorProps {
    selected: PaymentMethod;
    onSelect: (method: PaymentMethod) => void;
}

const METHODS: { key: PaymentMethod; label: string; icon: keyof typeof Ionicons.glyphMap; desc: string }[] = [
    { key: 'donate', label: 'Donate', icon: 'heart-outline', desc: 'Donate your scrap value' },
    { key: 'upi', label: 'UPI', icon: 'phone-portrait-outline', desc: 'Receive via UPI' },
    { key: 'bank_transfer', label: 'Bank Transfer', icon: 'business-outline', desc: 'Direct bank transfer' },
    { key: 'cash', label: 'Cash', icon: 'cash-outline', desc: 'Cash on pickup' },
];

export function PaymentMethodSelector({ selected, onSelect }: PaymentMethodSelectorProps) {
    return (
        <View style={styles.container}>
            {METHODS.map((method) => {
                const isSelected = selected === method.key;
                return (
                    <AnimatedPressable
                        key={method.key}
                        onPress={() => onSelect(method.key)}
                        style={[
                            styles.card,
                            isSelected && styles.cardSelected,
                        ]}
                    >
                        <View
                            style={[
                                styles.iconWrap,
                                isSelected && styles.iconWrapSelected,
                            ]}
                        >
                            <Ionicons
                                name={method.icon}
                                size={22}
                                color={isSelected ? theme.colors.white : theme.colors.primary}
                            />
                        </View>
                        <View style={styles.textWrap}>
                            <Text
                                style={[
                                    styles.label,
                                    isSelected && styles.labelSelected,
                                ]}
                            >
                                {method.label}
                            </Text>
                            <Text style={styles.desc}>{method.desc}</Text>
                        </View>
                        {isSelected && (
                            <Ionicons name="checkmark-circle" size={22} color={theme.colors.primary} />
                        )}
                    </AnimatedPressable>
                );
            })}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        gap: theme.spacing.sm,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.surface,
        borderWidth: 1.5,
        borderColor: theme.colors.border,
        borderRadius: theme.borderRadius.lg,
        padding: theme.spacing.md,
        gap: theme.spacing.md,
    },
    cardSelected: {
        borderColor: theme.colors.primary,
        backgroundColor: theme.colors.primaryLight,
    },
    iconWrap: {
        width: 44,
        height: 44,
        borderRadius: 14,
        backgroundColor: theme.colors.primaryLight,
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconWrapSelected: {
        backgroundColor: theme.colors.primary,
    },
    textWrap: {
        flex: 1,
    },
    label: {
        fontSize: theme.typography.sizes.md,
        fontWeight: '700',
        color: theme.colors.text,
    },
    labelSelected: {
        color: theme.colors.primaryDark,
    },
    desc: {
        fontSize: theme.typography.sizes.xs,
        color: theme.colors.textSecondary,
        marginTop: 2,
    },
});
