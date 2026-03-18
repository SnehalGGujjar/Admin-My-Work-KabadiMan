import React from 'react';
import { Image, Platform, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { theme } from '../../utils/theme';

interface HeaderProps {
    title?: string;
    rightAction?: React.ReactNode;
    style?: ViewStyle;
}

export const Header = ({ title, rightAction, style }: HeaderProps) => {
    return (
        <View style={[styles.container, style]}>
            <View style={styles.leftSection}>
                <Image
                    source={require('../../assets/images/kabadi_man_logo.jpg')}
                    style={styles.logo}
                    resizeMode="contain"
                />
                {title ? (
                    <Text style={styles.title} numberOfLines={1}>{title}</Text>
                ) : (
                    <Text style={styles.brand}>KABADI MAN</Text>
                )}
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
        backgroundColor: theme.colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.borderLight,
        ...(theme.shadows.sm as any),
    },
    leftSection: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    logo: {
        width: 36,
        height: 36,
        borderRadius: 10,
        marginRight: theme.spacing.md,
    },
    brand: {
        fontSize: theme.typography.sizes.xl,
        fontWeight: '800',
        color: theme.colors.primary,
        letterSpacing: 1.5,
        textTransform: 'uppercase',
    },
    title: {
        fontSize: theme.typography.sizes.xl,
        fontWeight: '700',
        color: theme.colors.text,
        letterSpacing: -0.3,
        textTransform: 'uppercase',
    },
    rightSection: {
        marginLeft: theme.spacing.md,
    },
});
