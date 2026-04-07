import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import React, { useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { AppButton } from '../../components/AppButton';
import { AppHeader } from '../../components/AppHeader';
import { theme } from '../../utils/theme';

const VEHICLE_TYPES = ['Car', 'Bike', 'Truck', 'Auto', 'Bus', 'Other'];

export default function ScrapVehicleScreen() {
    const { t } = useTranslation();
    const [address, setAddress] = useState('');
    const [vehicleType, setVehicleType] = useState('');
    const [vehicleNumber, setVehicleNumber] = useState('');
    const [brand, setBrand] = useState('');
    const [model, setModel] = useState('');
    const [remark, setRemark] = useState('');
    const [imageUri, setImageUri] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const pickImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            aspect: [4, 3],
            quality: 0.8,
        });
        if (!result.canceled) setImageUri(result.assets[0].uri);
    };

    const handleSubmit = async () => {
        if (!address.trim()) { Alert.alert(t('error'), t('addressRequired')); return; }
        if (!vehicleType) { Alert.alert(t('error'), t('vehicleTypeRequired')); return; }
        if (!vehicleNumber.trim()) { Alert.alert(t('error'), t('vehicleNumberRequired')); return; }
        if (!brand.trim()) { Alert.alert(t('error'), t('vehicleBrandRequired')); return; }

        setLoading(true);
        try {
            // For now, save locally and confirm
            await new Promise(resolve => setTimeout(resolve, 1000));
            Alert.alert(t('success'), t('scrapVehicleSubmitted'), [{ text: 'OK' }]);
            // Reset form
            setAddress(''); setVehicleType(''); setVehicleNumber('');
            setBrand(''); setModel(''); setRemark(''); setImageUri(null);
        } catch (e) {
            Alert.alert(t('error'), t('submitFailed'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <AppHeader title={t('scrapVehicle')} showBack />
            <ScrollView style={styles.scroll} contentContainerStyle={styles.container}>
                <Text style={styles.label}>{t('address')} *</Text>
                <TextInput style={styles.input} value={address} onChangeText={setAddress}
                    placeholder={t('enterAddress')} placeholderTextColor={theme.colors.textTertiary} multiline />

                <Text style={styles.label}>{t('vehicleType')} *</Text>
                <View style={styles.typeRow}>
                    {VEHICLE_TYPES.map(type => (
                        <TouchableOpacity key={type}
                            style={[styles.typeChip, vehicleType === type && styles.typeChipActive]}
                            onPress={() => setVehicleType(type)}>
                            <Text style={[styles.typeText, vehicleType === type && styles.typeTextActive]}>{type}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <Text style={styles.label}>{t('vehicleNumber')} *</Text>
                <TextInput style={styles.input} value={vehicleNumber} onChangeText={setVehicleNumber}
                    placeholder="e.g. KA-01-AB-1234" placeholderTextColor={theme.colors.textTertiary} autoCapitalize="characters" />

                <Text style={styles.label}>{t('vehicleBrand')} *</Text>
                <TextInput style={styles.input} value={brand} onChangeText={setBrand}
                    placeholder="e.g. Maruti, Honda" placeholderTextColor={theme.colors.textTertiary} />

                <Text style={styles.label}>{t('vehicleModel')}</Text>
                <TextInput style={styles.input} value={model} onChangeText={setModel}
                    placeholder="e.g. Swift, City" placeholderTextColor={theme.colors.textTertiary} />

                <Text style={styles.label}>{t('vehiclePhoto')}</Text>
                <TouchableOpacity style={styles.imagePicker} onPress={pickImage} activeOpacity={0.8}>
                    {imageUri ? (
                        <Image source={{ uri: imageUri }} style={styles.preview} />
                    ) : (
                        <>
                            <Ionicons name="camera-outline" size={28} color={theme.colors.primary} />
                            <Text style={styles.imageText}>{t('tapToAddPhoto')}</Text>
                        </>
                    )}
                </TouchableOpacity>

                <Text style={styles.label}>{t('remark')}</Text>
                <TextInput style={[styles.input, { minHeight: 80 }]} value={remark} onChangeText={setRemark}
                    placeholder={t('remarkPlaceholder')} placeholderTextColor={theme.colors.textTertiary}
                    multiline textAlignVertical="top" />

                <AppButton title={t('submitRequest')} onPress={handleSubmit} loading={loading}
                    size="lg" icon="checkmark-circle" iconPosition="right" fullWidth style={styles.cta} />

                <View style={{ height: 40 }} />
            </ScrollView>
        </>
    );
}

const styles = StyleSheet.create({
    scroll: { flex: 1, backgroundColor: theme.colors.background },
    container: { padding: theme.layout.screenPadding },
    label: { fontSize: theme.typography.sizes.sm, fontWeight: '600', color: theme.colors.textSecondary, marginBottom: 6, marginTop: theme.spacing.md },
    input: {
        backgroundColor: theme.colors.surface, borderWidth: 1.5, borderColor: theme.colors.border,
        borderRadius: theme.borderRadius.md, padding: theme.layout.cardPadding,
        fontSize: theme.typography.sizes.md, color: theme.colors.text,
    },
    typeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.sm },
    typeChip: {
        paddingHorizontal: theme.layout.cardPadding, paddingVertical: theme.spacing.sm,
        borderRadius: theme.borderRadius.full, borderWidth: 1.5, borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface,
    },
    typeChipActive: { backgroundColor: theme.colors.primaryLight, borderColor: theme.colors.primary },
    typeText: { fontSize: theme.typography.sizes.sm, color: theme.colors.textSecondary, fontWeight: '500' },
    typeTextActive: { color: theme.colors.primaryDark, fontWeight: '700' },
    imagePicker: {
        borderWidth: 1.5, borderStyle: 'dashed', borderColor: theme.colors.primary,
        borderRadius: theme.borderRadius.lg, height: 120, alignItems: 'center', justifyContent: 'center',
        backgroundColor: theme.colors.primaryLight, overflow: 'hidden',
    },
    preview: { width: '100%', height: '100%' },
    imageText: { color: theme.colors.primary, fontWeight: '600', fontSize: theme.typography.sizes.sm, marginTop: 4 },
    cta: { marginTop: theme.layout.sectionGap },
});
