import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../utils/theme';

interface ProfileProgressBarProps {
    percentage: number;
}

export const ProfileProgressBar = ({ percentage }: ProfileProgressBarProps) => {
    const bounded = Math.min(Math.max(percentage, 0), 100);

    return (
        <View>
            <View style={styles.header}>
                <Text style={styles.title}>Profile Completion</Text>
                <Text style={styles.pct}>{bounded}%</Text>
            </View>
            <View style={styles.track}>
                <LinearGradient
                    colors={theme.gradients.primary as any}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={[styles.fill, { width: `${bounded}%` }]}
                />
            </View>
            <Text style={styles.hint}>
                {bounded < 100 ? 'Complete your profile for a better experience' : 'Profile complete! 🎉'}
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: theme.spacing.sm,
    },
    title: {
        fontSize: theme.typography.sizes.sm,
        fontWeight: '600',
        color: theme.colors.text,
    },
    pct: {
        fontSize: theme.typography.sizes.md,
        color: theme.colors.primary,
        fontWeight: '800',
    },
    track: {
        height: 8,
        backgroundColor: theme.colors.borderLight,
        borderRadius: theme.borderRadius.full,
        overflow: 'hidden',
    },
    fill: {
        height: '100%',
        borderRadius: theme.borderRadius.full,
    },
    hint: {
        fontSize: theme.typography.sizes.xs,
        color: theme.colors.textSecondary,
        marginTop: theme.spacing.xs,
    },
});
