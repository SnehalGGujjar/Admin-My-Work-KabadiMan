import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Platform, StyleSheet, Text, TouchableOpacity, View, ViewStyle } from 'react-native';
import { theme } from '../utils/theme';

interface AppHeaderProps {
    title: string;
    subtitle?: string;
    showBack?: boolean;
    rightAction?: React.ReactNode;
    transparent?: boolean;
    style?: ViewStyle;
}

export const AppHeader = ({
    title,
    subtitle,
    showBack = false,
    rightAction,
    transparent = false,
    style,
}: AppHeaderProps) => {
    const router = useRouter();

    return (
        <View style={[
            styles.container,
            transparent && styles.transparent,
            style,
        ]}>
            <View style={styles.leftSection}>
                {showBack && (
                    <TouchableOpacity
                        onPress={() => router.back()}
                        style={styles.backButton}
                        hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                    >
                        <View style={styles.backCircle}>
                            <Ionicons name="arrow-back" size={20} color={theme.colors.text} />
                        </View>
                    </TouchableOpacity>
                )}
                <View style={styles.titleContainer}>
                    <Text style={styles.title} numberOfLines={1}>{title}</Text>
                    {subtitle && (
                        <Text style={styles.subtitle} numberOfLines={1}>{subtitle}</Text>
                    )}
                </View>
            </View>

            {rightAction && (
                <View style={styles.rightSection}>
                    {rightAction}
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: theme.spacing.md,
        paddingHorizontal: theme.layout.screenPadding,
        paddingTop: Platform.OS === 'web' ? theme.spacing.xl : theme.spacing.xxxxl,
        backgroundColor: theme.colors.background,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.borderLight,
    },
    transparent: {
        backgroundColor: 'transparent',
        borderBottomWidth: 0,
    },
    leftSection: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    backButton: {
        marginRight: theme.spacing.md,
    },
    backCircle: {
        width: 38,
        height: 38,
        borderRadius: 12,
        backgroundColor: theme.colors.surface,
        alignItems: 'center',
        justifyContent: 'center',
        ...(theme.shadows.sm as any),
    },
    titleContainer: {
        flex: 1,
    },
    title: {
        fontSize: theme.typography.sizes.xl,
        fontWeight: '700',
        color: theme.colors.text,
        letterSpacing: -0.3,
    },
    subtitle: {
        fontSize: theme.typography.sizes.sm,
        color: theme.colors.textSecondary,
        marginTop: 2,
    },
    rightSection: {
        marginLeft: theme.spacing.md,
    },
});
