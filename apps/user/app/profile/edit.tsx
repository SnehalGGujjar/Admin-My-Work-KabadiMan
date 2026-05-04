import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AppButton } from '../../components/AppButton';
import { AppHeader } from '../../components/AppHeader';
import { AppInput } from '../../components/AppInput';
import { ScreenContainer } from '../../components/ScreenContainer';
import { useAppStore } from '../../store';
import { theme } from '../../utils/theme';

export default function EditProfileScreen() {
    const router = useRouter();
    const { user, setUser } = useAppStore();

    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [gender, setGender] = useState('');
    const [dob, setDob] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadProfileData();
    }, []);

    const loadProfileData = async () => {
        try {
            const dataStr = await AsyncStorage.getItem('user_profile');
            if (dataStr) {
                const data = JSON.parse(dataStr);
                setFirstName(data.firstName || '');
                setLastName(data.lastName || '');
                setGender(data.gender || '');
                setDob(data.dob || '');
            } else if (user?.name) {
                const parts = user.name.split(' ');
                setFirstName(parts[0] || '');
                setLastName(parts.slice(1).join(' ') || '');
            }
        } catch (e) {
            console.error('Failed to load profile data', e);
        }
    };

    const calculateCompletion = (fName: string, lName: string, gndr: string, db: string) => {
        let count = 0;
        if (user?.phoneNumber) count++; // Mobile Number (1)
        if (fName.trim()) count++;      // First Name (2)
        if (lName.trim()) count++;      // Last Name (3)
        if (gndr.trim()) count++;       // Gender (4)
        if (db.trim()) count++;         // DOB (5)

        return (count / 5) * 100;
    };

    const handleSave = async () => {
        setLoading(true);
        try {
            const profileData = {
                firstName,
                lastName,
                gender,
                dob,
                phoneNumber: user?.phoneNumber
            };

            await AsyncStorage.setItem('user_profile', JSON.stringify(profileData));

            // Sync to backend
            try {
                const { apiClient } = require('../../services/apiClient');
                await apiClient('/api/auth/profile/update/', {
                    method: 'PATCH',
                    body: JSON.stringify({
                        name: `${firstName} ${lastName}`.trim(),
                    }),
                    headers: { 'Content-Type': 'application/json' },
                });
            } catch (apiErr) {
                console.warn('Backend profile sync failed (offline?):', apiErr);
            }

            const completionPercentage = calculateCompletion(firstName, lastName, gender, dob);
            const fullName = `${firstName} ${lastName}`.trim();

            // Update central store
            setUser({
                ...user,
                name: fullName,
                completionPercentage,
                isProfileComplete: fullName.length > 0,
            } as any);

            router.back();
        } catch (e) {
            console.error('Failed to save profile', e);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <AppHeader title="Edit Profile" showBack />
            <ScreenContainer scrollable contentContainerStyle={styles.container}>
                <View style={styles.formSection}>
                    <Text style={styles.sectionTitle}>Personal Information</Text>

                    <AppInput
                        label="First Name"
                        placeholder="John"
                        value={firstName}
                        onChangeText={setFirstName}
                    />

                    <AppInput
                        label="Last Name"
                        placeholder="Doe"
                        value={lastName}
                        onChangeText={setLastName}
                    />

                    <AppInput
                        label="Mobile Number"
                        placeholder="+91 XXXX XXXX"
                        value={user?.phoneNumber || ''}
                        editable={false}
                        onChangeText={() => { }}
                    />

                    <AppInput
                        label="Gender"
                        placeholder="Male, Female, or Other"
                        value={gender}
                        onChangeText={setGender}
                    />

                    <AppInput
                        label="Date of Birth"
                        placeholder="DD/MM/YYYY"
                        value={dob}
                        onChangeText={setDob}
                    />
                </View>

                <View style={styles.footer}>
                    <AppButton
                        title="Save Profile"
                        onPress={handleSave}
                        loading={loading}
                        style={styles.button}
                    />
                </View>
            </ScreenContainer>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: theme.spacing.xl,
        justifyContent: 'space-between',
        flexGrow: 1,
    },
    formSection: {
        flex: 1,
    },
    sectionTitle: {
        fontSize: theme.typography.sizes.lg,
        fontWeight: 'bold',
        color: theme.colors.text,
        marginBottom: theme.spacing.xl,
    },
    footer: {
        marginTop: theme.spacing.xxl,
    },
    button: {
        marginBottom: theme.spacing.md,
    }
});
