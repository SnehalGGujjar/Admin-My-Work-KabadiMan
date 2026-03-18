import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../utils/theme';

export const FooterBrand = () => {
    return (
        <View style={styles.container}>
            <View style={styles.logoRow}>
                <Ionicons name="leaf" size={20} color={theme.colors.primary} />
                <Text style={styles.brandName}>The KABADI Man</Text>
            </View>
            <Text style={styles.tagline}>India's Smart Scrap Collection App</Text>
            <Text style={styles.copyright}>© {new Date().getFullYear()} Kabadi Man. All rights reserved.</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: theme.spacing.xl,
        marginTop: theme.spacing.xl,
    },
    logoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.spacing.sm,
        marginBottom: theme.spacing.xs,
    },
    brandName: {
        fontSize: theme.typography.sizes.lg,
        fontWeight: '800',
        color: theme.colors.primary,
        letterSpacing: 0.5,
    },
    tagline: {
        fontSize: theme.typography.sizes.sm,
        color: theme.colors.textSecondary,
        marginBottom: theme.spacing.sm,
    },
    copyright: {
        fontSize: theme.typography.sizes.xs,
        color: theme.colors.textTertiary,
    },
});
