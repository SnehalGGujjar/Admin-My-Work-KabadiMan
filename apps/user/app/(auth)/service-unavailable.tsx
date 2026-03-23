import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AppButton } from '../../components/AppButton';
import { ScreenContainer } from '../../components/ScreenContainer';
import { useAppStore } from '../../store';
import { STORAGE_KEYS } from '../../utils/storage';
import { theme } from '../../utils/theme';

export default function ServiceUnavailableScreen() {
    const router = useRouter();
    const { selectedCity, user } = useAppStore();
    const [notified, setNotified] = useState(false);

    const handleNotifyMe = async () => {
        try {
            await AsyncStorage.setItem(STORAGE_KEYS.UNSUPPORTED_CITY_INTEREST, JSON.stringify({
                city: selectedCity,
                phone: user?.phoneNumber
            }));
            setNotified(true);
        } catch (e) {
            console.error('Failed to save interest', e);
        }
    };

    return (
        <ScreenContainer contentContainerStyle={styles.container}>
            <View style={styles.content}>
                <View style={styles.iconContainer}>
                    <Ionicons name="location-outline" size={80} color={theme.colors.error} />
                </View>

                <Text style={styles.title}>Service Not Available</Text>

                <Text style={styles.description}>
                    We are currently not operating in {selectedCity}. We are expanding rapidly and will be there soon!
                </Text>

                {notified ? (
                    <View style={styles.successBox}>
                        <Ionicons name="checkmark-circle" size={24} color={theme.colors.success} />
                        <Text style={styles.successText}>We'll notify you!</Text>
                    </View>
                ) : (
                    <AppButton
                        title="Notify Me When Available"
                        onPress={handleNotifyMe}
                        style={styles.button}
                    />
                )}

                <AppButton
                    title="Change City"
                    onPress={() => router.back()}
                    variant="outline"
                    style={styles.backButton}
                />
            </View>
        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: theme.spacing.xl,
    },
    content: {
        alignItems: 'center',
    },
    iconContainer: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: '#FFEBEE',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: theme.spacing.xl,
    },
    title: {
        fontSize: theme.typography.sizes.xxl,
        fontWeight: 'bold',
        color: theme.colors.text,
        marginBottom: theme.spacing.md,
        textAlign: 'center',
    },
    description: {
        fontSize: theme.typography.sizes.md,
        color: theme.colors.textSecondary,
        textAlign: 'center',
        lineHeight: 24,
        marginBottom: theme.spacing.xxl,
    },
    button: {
        width: '100%',
        marginBottom: theme.spacing.md,
    },
    backButton: {
        width: '100%',
    },
    successBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#E8F5E9',
        padding: theme.spacing.md,
        borderRadius: theme.borderRadius.md,
        marginBottom: theme.spacing.md,
        width: '100%',
        justifyContent: 'center',
    },
    successText: {
        marginLeft: theme.spacing.sm,
        color: theme.colors.success,
        fontWeight: 'bold',
        fontSize: theme.typography.sizes.md,
    }
});
