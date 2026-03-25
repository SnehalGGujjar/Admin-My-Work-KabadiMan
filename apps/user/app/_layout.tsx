import { Slot, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import '../i18n/translations'; // Initialize i18n
import { useAppStore } from '../store';
import { authStorage } from '../services/authStorage';
import { Platform, View, ActivityIndicator } from 'react-native';

export default function RootLayout() {
    const { language, user, logout } = useAppStore();
    const { i18n } = useTranslation();
    const router = useRouter();
    const [isChecking, setIsChecking] = useState(true);

    useEffect(() => {
        if (i18n.language !== language) {
             i18n.changeLanguage(language);
        }
    }, [language, i18n]);

    useEffect(() => {
        authStorage.getAccessToken().then(token => {
            if (!token) {
                if (user) {
                    logout();
                }
                // Short timeout to allow router to mount in certain platform cases
                setTimeout(() => {
                    router.replace('/(auth)');
                }, 100);
            }
            setIsChecking(false);
        });
    }, []);

    if (isChecking) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" color="#000" />
            </View>
        );
    }

    return (
        <>
            <StatusBar style="dark" />
            <Slot />
        </>
    );
}
