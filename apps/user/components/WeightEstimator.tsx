import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { theme } from '../utils/theme';

interface WeightEstimatorProps {
    weight: string;
    onWeightChange: (w: string) => void;
}

export function WeightEstimator({ weight, onWeightChange }: WeightEstimatorProps) {
    const numWeight = parseFloat(weight) || 0;

    return (
        <View style={styles.container}>
            {/* Weight Input */}
            <View style={styles.inputRow}>
                <TextInput
                    style={styles.input}
                    placeholder="0"
                    placeholderTextColor={theme.colors.textTertiary}
                    keyboardType="numeric"
                    value={weight}
                    onChangeText={onWeightChange}
                    maxLength={5}
                />
                <Text style={styles.unit}>kg (approx)</Text>
            </View>

            {/* Weight Display */}
            {numWeight > 0 && (
                <View style={styles.chargeCard}>
                    <View style={styles.chargeLeft}>
                        <Ionicons name="scale-outline" size={22} color={theme.colors.primary} />
                        <View>
                            <Text style={styles.chargeTitle}>Estimated Weight</Text>
                            <Text style={styles.chargeSub}>{numWeight}kg of scrap</Text>
                        </View>
                    </View>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {},
    inputRow: {
        flexDirection: 'row', alignItems: 'center',
        backgroundColor: theme.colors.surface, borderWidth: 1.5,
        borderColor: theme.colors.border, borderRadius: theme.borderRadius.lg,
        paddingHorizontal: theme.layout.cardPadding,
        marginBottom: theme.spacing.md, gap: theme.spacing.sm,
    },
    input: {
        fontSize: theme.typography.sizes.xxl, fontWeight: '800',
        color: theme.colors.text, paddingVertical: theme.spacing.md,
        minWidth: 60, textAlign: 'center',
    },
    unit: { fontSize: theme.typography.sizes.md, color: theme.colors.textSecondary, fontWeight: '500' },
    chargeCard: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
        padding: theme.layout.cardPadding, borderRadius: theme.borderRadius.lg,
        backgroundColor: theme.colors.primaryLight,
    },
    chargeLeft: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.md, flex: 1 },
    chargeTitle: { fontSize: theme.typography.sizes.md, fontWeight: '700', color: theme.colors.primary },
    chargeSub: { fontSize: theme.typography.sizes.xs, color: theme.colors.textSecondary, marginTop: 2 },
});
