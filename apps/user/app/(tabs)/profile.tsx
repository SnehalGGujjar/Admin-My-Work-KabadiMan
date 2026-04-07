import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LanguageSelector } from '../../components/LanguageSelector';
import { ProfileProgressBar } from '../../components/ProfileProgressBar';
import { ScreenContainer } from '../../components/ScreenContainer';
import { Avatar } from '../../components/ui/Avatar';
import { useAppStore } from '../../store';
import { theme } from '../../utils/theme';
import { orderService, AddressData } from '../../services/orderService';

export default function ProfileScreen() {
    const { t } = useTranslation();
    const router = useRouter();
    const { user, logout } = useAppStore();
    const [defaultAddress, setDefaultAddress] = useState<AddressData | null>(null);

    useEffect(() => {
        orderService.getDefaultAddress().then((addr) => {
            if (addr) setDefaultAddress(addr);
        });
    }, []);

    const handleLogout = () => {
        logout();
        // @ts-ignore
        router.replace('/(auth)');
    };

    const renderItem = (
        icon: keyof typeof Ionicons.glyphMap,
        title: string,
        onPress?: () => void,
        showDivider = true,
        subtitle?: string,
    ) => (
        <React.Fragment key={title}>
            <TouchableOpacity style={styles.item} onPress={onPress} activeOpacity={0.7}>
                <View style={styles.itemLeft}>
                    <View style={styles.itemIconBg}>
                        <Ionicons name={icon} size={18} color={theme.colors.primary} />
                    </View>
                    <View>
                        <Text style={styles.itemTitle}>{title}</Text>
                        {subtitle && (
                            <Text style={styles.itemSubtitle} numberOfLines={1}>{subtitle}</Text>
                        )}
                    </View>
                </View>
                <Ionicons name="chevron-forward" size={18} color={theme.colors.textTertiary} />
            </TouchableOpacity>
            {showDivider && <View style={styles.itemDivider} />}
        </React.Fragment>
    );

    return (
        <ScreenContainer scrollable contentContainerStyle={styles.container}>
            {/* Gradient Header */}
            <LinearGradient
                colors={theme.gradients.hero as any}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.profileHeader}
            >
                <View style={styles.headerDecor1} />
                <View style={styles.headerDecor2} />
                <View style={styles.profileRow}>
                    <Avatar name={user?.name || 'U'} size="lg" showRing />
                    <View style={styles.userInfo}>
                        <Text style={styles.userName}>{user?.name || 'User Name'}</Text>
                        <Text style={styles.userPhone}>{user?.phoneNumber || '+91 XXXX XXXX'}</Text>
                    </View>
                    <TouchableOpacity
                        style={styles.editBtn}
                        onPress={() => router.push('/profile/edit' as any)}
                    >
                        <Ionicons name="create-outline" size={18} color={theme.colors.white} />
                    </TouchableOpacity>
                </View>
            </LinearGradient>

            {/* Progress */}
            <View style={styles.progressCard}>
                <TouchableOpacity onPress={() => router.push('/profile/edit' as any)}>
                    <ProfileProgressBar percentage={user?.completionPercentage || 40} />
                </TouchableOpacity>
            </View>

            {/* Main Options */}
            <View style={styles.section}>
                <Text style={styles.sectionLabel}>{t('mainOptions')}</Text>
                <View style={styles.card}>
                    {renderItem('cube-outline', t('pickupRequests'), () => router.push('/profile/pickup-requests' as any))}
                    {renderItem('gift-outline', t('referAndEarn'), () => router.push('/profile/refer-earn' as any))}
                    {renderItem('wallet-outline', t('totalEarned'), () => router.push('/profile/total-earned' as any))}
                    {renderItem('location-outline', t('savedAddresses'), () => router.push('/profile/addresses' as any), false,
                        defaultAddress ? defaultAddress.address : undefined
                    )}
                </View>
            </View>

            {/* Ratings */}
            <View style={styles.section}>
                <Text style={styles.sectionLabel}>{t('ratingsSection')}</Text>
                <View style={styles.card}>
                    {renderItem('star-outline', t('ratings'), () => router.push('/profile/ratings' as any), false)}
                </View>
            </View>

            {/* Language */}
            <View style={styles.section}>
                <Text style={styles.sectionLabel}>{t('accountSettings')}</Text>
                <View style={styles.card}>
                    <LanguageSelector />
                </View>
            </View>

            {/* Other Services */}
            <View style={styles.section}>
                <Text style={styles.sectionLabel}>{t('otherServices')}</Text>
                <View style={styles.card}>
                    {renderItem('business-outline', t('bulkScrap'), () => router.push('/profile/bulk-scrap' as any))}
                    {renderItem('car-sport-outline', t('scrapVehicle'), () => router.push('/profile/scrap-vehicle' as any), false)}
                </View>
            </View>

            {/* Support */}
            <View style={styles.section}>
                <Text style={styles.sectionLabel}>{t('supportAndMore')}</Text>
                <View style={styles.card}>
                    {renderItem('chatbox-outline', t('feedback'), () => router.push('/profile/feedback' as any))}
                    {renderItem('help-circle-outline', t('helpAndSupport'), () => router.push('/profile/support' as any))}
                    {renderItem('shield-checkmark-outline', t('privacyPolicy'), () => router.push('/profile/privacy' as any))}
                    {renderItem('document-text-outline', t('termsAndConditions'), () => router.push('/profile/terms' as any), false)}
                </View>
            </View>

            {/* Logout */}
            <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout} activeOpacity={0.8}>
                <Ionicons name="log-out-outline" size={20} color={theme.colors.error} />
                <Text style={styles.logoutText}>{t('logout')}</Text>
            </TouchableOpacity>

            <View style={{ height: theme.spacing.xxl }} />
        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 0,
    },
    profileHeader: {
        paddingTop: Platform.OS === 'web' ? theme.spacing.xxl : theme.spacing.xxxxl,
        paddingBottom: theme.spacing.xxl,
        paddingHorizontal: theme.layout.screenPadding,
        overflow: 'hidden',
    },
    headerDecor1: {
        position: 'absolute',
        width: 180,
        height: 180,
        borderRadius: 90,
        backgroundColor: 'rgba(255,255,255,0.06)',
        top: -50,
        right: -30,
    },
    headerDecor2: {
        position: 'absolute',
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: 'rgba(255,255,255,0.04)',
        bottom: -20,
        left: 20,
    },
    profileRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    userInfo: {
        flex: 1,
        marginLeft: theme.spacing.lg,
    },
    userName: {
        fontSize: theme.typography.sizes.xl,
        fontWeight: '800',
        color: theme.colors.white,
        letterSpacing: -0.2,
    },
    userPhone: {
        fontSize: theme.typography.sizes.sm,
        color: 'rgba(255,255,255,0.8)',
        marginTop: 4,
    },
    editBtn: {
        width: 36,
        height: 36,
        borderRadius: 12,
        backgroundColor: 'rgba(255,255,255,0.15)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    progressCard: {
        marginHorizontal: theme.layout.screenPadding,
        marginTop: -theme.spacing.lg,
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.lg,
        padding: theme.layout.cardPadding,
        ...(theme.shadows.md as any),
    },
    section: {
        marginTop: theme.layout.sectionGap,
        paddingHorizontal: theme.layout.screenPadding,
    },
    sectionLabel: {
        fontSize: theme.typography.sizes.xs,
        fontWeight: '700',
        color: theme.colors.textTertiary,
        marginBottom: theme.spacing.sm,
        paddingHorizontal: theme.spacing.xs,
        letterSpacing: 1.2,
    },
    card: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.lg,
        padding: theme.spacing.md,
        ...(theme.shadows.sm as any),
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: theme.spacing.md,
        paddingHorizontal: theme.spacing.sm,
    },
    itemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    itemIconBg: {
        width: 36,
        height: 36,
        borderRadius: 10,
        backgroundColor: theme.colors.primaryLight,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: theme.spacing.md,
    },
    itemTitle: {
        fontSize: theme.typography.sizes.md,
        color: theme.colors.text,
        fontWeight: '500',
    },
    itemSubtitle: {
        fontSize: theme.typography.sizes.xs,
        color: theme.colors.textSecondary,
        marginTop: 2,
        maxWidth: 200,
    },
    itemDivider: {
        height: 1,
        backgroundColor: theme.colors.divider,
        marginHorizontal: theme.spacing.sm,
    },
    logoutBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: theme.spacing.xxl,
        marginHorizontal: theme.layout.screenPadding,
        paddingVertical: theme.spacing.lg,
        backgroundColor: theme.colors.errorLight,
        borderRadius: theme.borderRadius.lg,
        gap: theme.spacing.sm,
    },
    logoutText: {
        fontSize: theme.typography.sizes.md,
        fontWeight: '700',
        color: theme.colors.error,
    },
});
