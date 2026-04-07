import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { AppButton } from '../../components/AppButton';
import { AppHeader } from '../../components/AppHeader';
import { ScreenContainer } from '../../components/ScreenContainer';
import { theme } from '../../utils/theme';

export default function FeedbackScreen() {
    const { t } = useTranslation();
    const router = useRouter();
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        if (rating === 0) { Alert.alert(t('error'), t('pleaseSelectRating')); return; }
        setLoading(true);
        try {
            await new Promise(resolve => setTimeout(resolve, 800));
            Alert.alert(t('thankYou'), t('feedbackSubmittedMsg'));
            setRating(0);
            setComment('');
        } catch (e) {
            Alert.alert(t('error'), t('submitFailed'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <AppHeader title={t('feedback')} showBack />
            <ScreenContainer scrollable contentContainerStyle={styles.container}>
                <Text style={styles.title}>{t('feedbackTitle')}</Text>
                <Text style={styles.subtitle}>{t('feedbackSubtitle')}</Text>

                <View style={styles.starsRow}>
                    {[1, 2, 3, 4, 5].map((star) => (
                        <TouchableOpacity key={star} onPress={() => setRating(star)} activeOpacity={0.7}>
                            <Ionicons
                                name={star <= rating ? 'star' : 'star-outline'}
                                size={40}
                                color={star <= rating ? '#FFB800' : theme.colors.textTertiary}
                            />
                        </TouchableOpacity>
                    ))}
                </View>

                <TextInput
                    style={styles.textArea}
                    placeholder={t('feedbackPlaceholder')}
                    placeholderTextColor={theme.colors.textTertiary}
                    multiline
                    numberOfLines={5}
                    value={comment}
                    onChangeText={setComment}
                    textAlignVertical="top"
                />

                <AppButton
                    title={t('submitFeedback')}
                    onPress={handleSubmit}
                    loading={loading}
                    size="lg"
                    icon="send-outline"
                    iconPosition="right"
                    fullWidth
                    style={styles.cta}
                />

                {/* Support prompt */}
                <TouchableOpacity
                    style={styles.supportBox}
                    onPress={() => router.push('/profile/support' as any)}
                    activeOpacity={0.7}
                >
                    <View style={styles.supportIconBg}>
                        <Ionicons name="headset-outline" size={24} color={theme.colors.primary} />
                    </View>
                    <View style={styles.supportContent}>
                        <Text style={styles.supportText}>{t('feedbackSupportPrompt')}</Text>
                        <Text style={styles.supportLink}>{t('goToHelpSupport')}</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={20} color={theme.colors.primary} />
                </TouchableOpacity>
            </ScreenContainer>
        </>
    );
}

const styles = StyleSheet.create({
    container: { padding: theme.layout.screenPadding, paddingBottom: theme.spacing.xxxl },
    title: { fontSize: theme.typography.sizes.xl, fontWeight: '800', color: theme.colors.text, marginBottom: theme.spacing.xs },
    subtitle: { fontSize: theme.typography.sizes.sm, color: theme.colors.textSecondary, marginBottom: theme.layout.sectionGap, lineHeight: 20 },
    starsRow: {
        flexDirection: 'row', justifyContent: 'center', gap: theme.spacing.md,
        marginBottom: theme.layout.sectionGap,
    },
    textArea: {
        backgroundColor: theme.colors.surface, borderWidth: 1.5, borderColor: theme.colors.border,
        borderRadius: theme.borderRadius.md, padding: theme.layout.cardPadding,
        fontSize: theme.typography.sizes.md, color: theme.colors.text, minHeight: 120,
    },
    cta: { marginTop: theme.layout.sectionGap },
    supportBox: {
        flexDirection: 'row', alignItems: 'center',
        backgroundColor: theme.colors.primaryLight, borderRadius: theme.borderRadius.lg,
        padding: theme.layout.cardPadding, marginTop: theme.layout.sectionGap, gap: theme.spacing.md,
    },
    supportIconBg: {
        width: 44, height: 44, borderRadius: 14,
        backgroundColor: theme.colors.surface, alignItems: 'center', justifyContent: 'center',
    },
    supportContent: { flex: 1 },
    supportText: { fontSize: theme.typography.sizes.sm, color: theme.colors.primaryDark, fontWeight: '500', lineHeight: 18 },
    supportLink: { fontSize: theme.typography.sizes.sm, color: theme.colors.primary, fontWeight: '700', marginTop: 4 },
});
