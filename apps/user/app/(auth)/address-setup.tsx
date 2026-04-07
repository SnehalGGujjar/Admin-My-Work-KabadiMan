import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View, Platform, Alert } from 'react-native';
import { AppButton } from '../../components/AppButton';
import { AppHeader } from '../../components/AppHeader';
import { ScreenContainer } from '../../components/ScreenContainer';
import { theme } from '../../utils/theme';
import { authStorage } from '../../services/authStorage';
import { useAppStore } from '../../store';
import { useTranslation } from 'react-i18next';
import * as ExpoLocation from 'expo-location';

const BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://192.168.29.120:8000';

export default function AddressSetupScreen() {
    const { t } = useTranslation();
    const router = useRouter();
    const { selectedCity, completeOnboarding } = useAppStore();
    const [flatNo, setFlatNo] = useState('');
    const [street, setStreet] = useState('');
    const [landmark, setLandmark] = useState('');
    const [pincode, setPincode] = useState('');
    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');

    const handleSubmit = async () => {
        setErrorMsg('');
        if (!flatNo.trim() || !street.trim()) {
            setErrorMsg(t('addressFlatStreetRequired'));
            return;
        }

        setLoading(true);

        try {
            let latitude = null;
            let longitude = null;

            if (Platform.OS !== 'web') {
                const { status } = await ExpoLocation.requestForegroundPermissionsAsync();
                if (status === 'granted') {
                    const loc = await ExpoLocation.getCurrentPositionAsync({});
                    latitude = loc.coords.latitude;
                    longitude = loc.coords.longitude;
                }
            }

            const accessToken = await authStorage.getAccessToken();
            if (!accessToken) {
                setErrorMsg(t('authError'));
                setLoading(false);
                return;
            }

            const response = await fetch(`${BASE_URL}/api/locations/save-address/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${accessToken}`
                },
                body: JSON.stringify({
                    full_address: flatNo && street ? `${flatNo}, ${street}` : flatNo || street,
                    landmark: landmark,
                    pincode: pincode,
                    city: selectedCity || '',
                    latitude: latitude,
                    longitude: longitude
                })
            });

            if (response.ok) {
                completeOnboarding();
                // @ts-ignore
                router.replace('/(tabs)/home');
            } else {
                const data = await response.json();
                setErrorMsg(data.error || t('addressSaveFailed'));
            }
        } catch (error) {
            console.error(error);
            setErrorMsg(t('networkError'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <AppHeader title={t('setupAddress')} showBack />
            <ScreenContainer contentContainerStyle={styles.container}>
                <View style={styles.headerArea}>
                    <Text style={styles.title}>{t('whereAreYou')}</Text>
                    <Text style={styles.subtitle}>
                        {t('addressSetupSubtitle')}
                    </Text>
                </View>

                {!!errorMsg && (
                    <View style={styles.errorBox}>
                        <Ionicons name="alert-circle" size={18} color={theme.colors.error} />
                        <Text style={styles.errorText}>{errorMsg}</Text>
                    </View>
                )}

                <View style={styles.form}>
                    <TextInput
                        style={styles.input}
                        placeholder={t('flatNoPlaceholder')}
                        placeholderTextColor={theme.colors.textTertiary}
                        value={flatNo}
                        onChangeText={setFlatNo}
                    />
                    <TextInput
                        style={styles.input}
                        placeholder={t('streetPlaceholder')}
                        placeholderTextColor={theme.colors.textTertiary}
                        value={street}
                        onChangeText={setStreet}
                    />
                    <TextInput
                        style={styles.input}
                        placeholder={t('landmarkPlaceholder')}
                        placeholderTextColor={theme.colors.textTertiary}
                        value={landmark}
                        onChangeText={setLandmark}
                    />
                    <TextInput
                        style={styles.input}
                        placeholder={t('pincodePlaceholder')}
                        placeholderTextColor={theme.colors.textTertiary}
                        value={pincode}
                        onChangeText={setPincode}
                        keyboardType="number-pad"
                    />
                </View>

                <View style={styles.gpsNoteBox}>
                    <Ionicons name="location-outline" size={24} color={theme.colors.primary} />
                    <Text style={styles.gpsNoteText}>
                        {t('gpsNote')}
                    </Text>
                </View>

                <AppButton
                    title={t('saveProceed')}
                    onPress={handleSubmit}
                    loading={loading}
                    size="lg"
                    icon="arrow-forward"
                    iconPosition="right"
                    fullWidth
                    style={styles.submitBtn}
                />
            </ScreenContainer>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: theme.layout.screenPadding,
        paddingBottom: theme.spacing.xxxl,
    },
    headerArea: {
        marginBottom: theme.layout.sectionGap,
    },
    title: {
        fontSize: theme.typography.sizes.xl,
        fontWeight: '800',
        color: theme.colors.text,
        marginBottom: theme.spacing.xs,
    },
    subtitle: {
        fontSize: theme.typography.sizes.sm,
        color: theme.colors.textSecondary,
    },
    errorBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.errorLight,
        borderRadius: theme.borderRadius.md,
        padding: theme.spacing.md,
        marginBottom: theme.spacing.lg,
        gap: theme.spacing.sm,
    },
    errorText: {
        flex: 1,
        color: theme.colors.error,
        fontSize: theme.typography.sizes.sm,
        fontWeight: '500',
    },
    form: {
        marginBottom: theme.layout.sectionGap,
    },
    input: {
        backgroundColor: theme.colors.surface,
        borderWidth: 1.5,
        borderColor: theme.colors.border,
        borderRadius: theme.borderRadius.md,
        padding: theme.layout.cardPadding,
        fontSize: theme.typography.sizes.md,
        color: theme.colors.text,
        marginBottom: theme.spacing.md,
    },
    gpsNoteBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.primaryLight,
        borderRadius: theme.borderRadius.md,
        padding: theme.spacing.md,
        marginBottom: theme.spacing.xl,
        gap: theme.spacing.md,
    },
    gpsNoteText: {
        flex: 1,
        color: theme.colors.primaryDark,
        fontSize: theme.typography.sizes.sm,
        fontWeight: '600',
        lineHeight: 20,
    },
    submitBtn: {
        marginTop: theme.spacing.md,
    },
});
