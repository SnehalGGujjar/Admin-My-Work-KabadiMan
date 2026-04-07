import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Alert, Linking, Platform, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { AppButton } from '../../components/AppButton';
import { AppHeader } from '../../components/AppHeader';
import { ScreenContainer } from '../../components/ScreenContainer';
import { theme } from '../../utils/theme';

const EMAIL = 'contact.kabadiman@gmail.com';
const SUBJECT = 'Bulk Scrap Inquiry';

export default function BulkScrapScreen() {
    const { t } = useTranslation();

    const handleEmail = async () => {
        const body = encodeURIComponent(
            'Hello KabadiMan,\n\nI have bulk scrap for pickup.\n\nLocation: \nType of scrap: \nEstimated quantity: \n\nPlease contact me for further details.\n\nThank you.'
        );
        const subject = encodeURIComponent(SUBJECT);
        const mailtoUrl = `mailto:${EMAIL}?subject=${subject}&body=${body}`;

        try {
            const supported = await Linking.canOpenURL(mailtoUrl);
            if (supported) {
                await Linking.openURL(mailtoUrl);
            } else {
                // Try Gmail directly on Android
                if (Platform.OS === 'android') {
                    const gmailUrl = `intent://send?to=${EMAIL}&subject=${subject}&body=${body}#Intent;scheme=mailto;package=com.google.android.gm;end`;
                    await Linking.openURL(gmailUrl).catch(() => {
                        Alert.alert(t('error'), t('noEmailApp'));
                    });
                } else {
                    Alert.alert(t('error'), t('noEmailApp'));
                }
            }
        } catch (err) {
            Alert.alert(t('error'), t('noEmailApp'));
        }
    };

    return (
        <>
            <AppHeader title={t('bulkScrap')} showBack />
            <ScreenContainer scrollable={false} contentContainerStyle={styles.container}>
                <View style={styles.content}>
                    <View style={styles.iconCircle}>
                        <Ionicons name="business-outline" size={48} color={theme.colors.primary} />
                    </View>

                    <Text style={styles.title}>{t('bulkScrapTitle')}</Text>
                    <Text style={styles.description}>{t('bulkScrapDescription')}</Text>

                    <View style={styles.emailBox}>
                        <Ionicons name="mail-outline" size={20} color={theme.colors.primary} />
                        <Text style={styles.emailText}>{EMAIL}</Text>
                    </View>

                    <AppButton
                        title={t('emailUs')}
                        onPress={handleEmail}
                        size="lg"
                        icon="mail-outline"
                        fullWidth
                        style={styles.cta}
                    />
                </View>
            </ScreenContainer>
        </>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center' },
    content: { alignItems: 'center', paddingHorizontal: theme.layout.screenPadding },
    iconCircle: {
        width: 100, height: 100, borderRadius: 50,
        backgroundColor: theme.colors.primaryLight,
        alignItems: 'center', justifyContent: 'center', marginBottom: theme.spacing.xl,
    },
    title: {
        fontSize: theme.typography.sizes.xl, fontWeight: '800',
        color: theme.colors.text, textAlign: 'center', marginBottom: theme.spacing.sm,
    },
    description: {
        fontSize: theme.typography.sizes.md, color: theme.colors.textSecondary,
        textAlign: 'center', lineHeight: 22, marginBottom: theme.spacing.xl,
    },
    emailBox: {
        flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm,
        backgroundColor: theme.colors.primaryLight, borderRadius: theme.borderRadius.lg,
        paddingHorizontal: theme.layout.cardPadding, paddingVertical: theme.spacing.md,
        marginBottom: theme.spacing.lg,
    },
    emailText: { fontSize: theme.typography.sizes.md, fontWeight: '600', color: theme.colors.primaryDark },
    cta: { marginTop: theme.spacing.sm },
});
