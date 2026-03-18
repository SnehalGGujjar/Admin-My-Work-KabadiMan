import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AppButton } from '../../components/AppButton';
import { ScreenContainer } from '../../components/ScreenContainer';
import { theme } from '../../utils/theme';

export default function WaitingScreen() {
    const router = useRouter();

    return (
        <ScreenContainer contentContainerStyle={styles.container}>
            <View style={styles.content}>
                <View style={styles.clockContainer}>
                    <Ionicons name="time-outline" size={100} color={theme.colors.primary} />
                    <View style={styles.badge}>
                        <Ionicons name="hourglass-outline" size={20} color={theme.colors.white} />
                    </View>
                </View>

                <Text style={styles.title}>On Hold</Text>

                <Text style={styles.description}>
                    Your pickup request is currently in the queue. A partner will be assigned to your address shortly. Please bear with us while we arrange the best service for you.
                </Text>

                <View style={styles.statusBox}>
                    <View style={styles.statusDot} />
                    <Text style={styles.statusText}>Searching for nearby partners...</Text>
                </View>
            </View>

            <View style={styles.footer}>
                <AppButton
                    title="Go to Explore"
                    onPress={() => router.replace('/explore')}
                    style={styles.button}
                />
                <AppButton
                    title="Go to Home"
                    onPress={() => router.replace('/home')}
                    variant="outline"
                    style={styles.cancelBtn}
                />
            </View>
        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: theme.layout.screenPadding,
        justifyContent: 'space-between',
    },
    content: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    clockContainer: {
        width: 160,
        height: 160,
        borderRadius: 80,
        backgroundColor: `${theme.colors.primary}08`,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: theme.spacing.xl,
        position: 'relative',
    },
    badge: {
        position: 'absolute',
        bottom: 10,
        right: 15,
        backgroundColor: theme.colors.accent,
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 3,
        borderColor: theme.colors.background,
    },
    title: {
        fontSize: theme.typography.sizes.xxl,
        fontWeight: 'bold',
        color: theme.colors.text,
        marginBottom: theme.spacing.md,
    },
    description: {
        fontSize: theme.typography.sizes.md,
        color: theme.colors.textSecondary,
        textAlign: 'center',
        lineHeight: 24,
        marginBottom: theme.spacing.xxl,
    },
    statusBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.surface,
        paddingHorizontal: theme.spacing.lg,
        paddingVertical: theme.spacing.md,
        borderRadius: theme.borderRadius.full,
        borderWidth: 1,
        borderColor: theme.colors.border,
        ...(theme.shadows.sm as any),
    },
    statusDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#FFC107',
        marginRight: theme.spacing.sm,
    },
    statusText: {
        fontSize: theme.typography.sizes.sm,
        color: theme.colors.text,
        fontWeight: '500',
    },
    footer: {
        width: '100%',
    },
    button: {
        marginBottom: theme.spacing.md,
    },
    cancelBtn: {
        borderColor: theme.colors.border,
    }
});
