import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Alert, Linking, Platform, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { AppButton } from '../../components/AppButton';
import { AppHeader } from '../../components/AppHeader';
import { FAQItem } from '../../components/FAQItem';
import { ScreenContainer } from '../../components/ScreenContainer';
import { theme } from '../../utils/theme';

const WHATSAPP_NUMBER = '918861183111';

export default function SupportScreen() {
    const { t } = useTranslation();

    const handleWhatsApp = async () => {
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t('whatsappMessage'))}`;
        try {
            const supported = await Linking.canOpenURL(url);
            if (supported) {
                await Linking.openURL(url);
            } else {
                // Fallback to phone call
                const telUrl = `tel:+${WHATSAPP_NUMBER}`;
                const telSupported = await Linking.canOpenURL(telUrl);
                if (telSupported) {
                    await Linking.openURL(telUrl);
                } else {
                    Alert.alert(t('error'), t('whatsappNotAvailable'));
                }
            }
        } catch (err) {
            Alert.alert(t('error'), t('whatsappNotAvailable'));
        }
    };

    return (
        <>
            <AppHeader title={t('helpAndSupport')} showBack />
            <ScreenContainer scrollable contentContainerStyle={styles.container}>
                {/* Header */}
                <View style={styles.headerSection}>
                    <View style={styles.iconCircle}>
                        <Ionicons name="headset-outline" size={48} color={theme.colors.primary} />
                    </View>
                    <Text style={styles.title}>{t('needHelp')}</Text>
                    <Text style={styles.subtitle}>{t('needHelpDesc')}</Text>
                </View>

                {/* WhatsApp Button */}
                <AppButton
                    title={t('connectWhatsApp')}
                    onPress={handleWhatsApp}
                    size="lg"
                    icon="logo-whatsapp"
                    fullWidth
                    style={styles.whatsappBtn}
                />

                {/* Phone number info */}
                <View style={styles.phoneBox}>
                    <Ionicons name="call-outline" size={18} color={theme.colors.primary} />
                    <Text style={styles.phoneText}>+91 88611 83111</Text>
                </View>

                {/* FAQs */}
                <View style={styles.faqSection}>
                    <Text style={styles.faqTitle}>{t('faqTitle')}</Text>

                    <FAQItem
                        question={t('faq1Question')}
                        answer={t('faq1Answer')}
                    />
                    <FAQItem
                        question={t('faq2Question')}
                        answer={t('faq2Answer')}
                    />
                    <FAQItem
                        question={t('faq3Question')}
                        answer={t('faq3Answer')}
                    />
                    <FAQItem
                        question={t('faq4Question')}
                        answer={t('faq4Answer')}
                    />
                    <FAQItem
                        question={t('faq5Question')}
                        answer={t('faq5Answer')}
                    />
                </View>

                <View style={{ height: theme.spacing.xxl }} />
            </ScreenContainer>
        </>
    );
}

const styles = StyleSheet.create({
    container: { padding: theme.layout.screenPadding },
    headerSection: { alignItems: 'center', marginBottom: theme.layout.sectionGap },
    iconCircle: {
        width: 100, height: 100, borderRadius: 50,
        backgroundColor: theme.colors.primaryLight,
        alignItems: 'center', justifyContent: 'center', marginBottom: theme.spacing.lg,
    },
    title: { fontSize: theme.typography.sizes.xl, fontWeight: '800', color: theme.colors.text, textAlign: 'center' },
    subtitle: { fontSize: theme.typography.sizes.sm, color: theme.colors.textSecondary, textAlign: 'center', marginTop: theme.spacing.xs, lineHeight: 20 },
    whatsappBtn: { marginBottom: theme.spacing.md },
    phoneBox: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
        gap: theme.spacing.sm, marginBottom: theme.layout.sectionGap,
    },
    phoneText: { fontSize: theme.typography.sizes.md, color: theme.colors.primary, fontWeight: '600' },
    faqSection: { marginTop: theme.spacing.md },
    faqTitle: {
        fontSize: theme.typography.sizes.lg, fontWeight: '700', color: theme.colors.text,
        marginBottom: theme.spacing.lg,
    },
});
