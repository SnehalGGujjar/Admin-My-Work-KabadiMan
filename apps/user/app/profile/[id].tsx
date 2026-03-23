import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AppHeader } from '../../components/AppHeader';
import { ScreenContainer } from '../../components/ScreenContainer';
import { theme } from '../../utils/theme';

export default function ProfileDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();

    let title = 'Details';
    let content = <Text style={styles.placeholderText}>This content will be updated soon.</Text>;

    switch (id) {
        case 'pickup-requests':
            title = 'Pickup Requests';
            content = <Text style={styles.placeholderText}>No previous pickup requests found.</Text>;
            break;
        case 'refer-earn':
            title = 'Refer and Earn';
            content = <Text style={styles.placeholderText}>Invite friends and earn rewards. Coming soon!</Text>;
            break;
        case 'payments':
            title = 'Payment Methods';
            content = <Text style={styles.placeholderText}>Manage your UPI and bank details here taking payments directly from partners.</Text>;
            break;
        case 'addresses':
            title = 'Saved Addresses';
            content = <Text style={styles.placeholderText}>Manage your residential and business pickup locations.</Text>;
            break;
        case 'ratings':
            title = 'Rating & Feedback';
            content = <Text style={styles.placeholderText}>Rate your latest pickup experience. Share feedback here.</Text>;
            break;
        case 'bulk-scrap':
            title = 'Bulk Scrap';
            content = <Text style={styles.placeholderText}>Are you a business or industry? Contact us for specialized bulk corporate scrap lifting rates.</Text>;
            break;
        case 'scrap-vehicle':
            title = 'Scrap Vehicle Pickup';
            content = <Text style={styles.placeholderText}>We handle environmentally safe vehicle scrapping. Schedule an evaluation.</Text>;
            break;
        case 'support':
            title = 'Help & Support';
            content = <Text style={styles.placeholderText}>Have an issue with your pickup? Reach out to our 24/7 support line.</Text>;
            break;
        case 'privacy':
            title = 'Privacy Policy';
            content = (
                <View style={styles.legalContent}>
                    <Text style={styles.paragraph}>
                        At Kabadi Man, we take your privacy very seriously. We protect your personal data including name, address and phone numbers ensuring it is only shared securely with authorized partners.
                    </Text>
                    <Text style={styles.paragraph}>
                        We do not sell your data to third parties. We comply strictly with local regulations. Location data is only fetched while the application is active mapping the pickup logistics.
                    </Text>
                    <Text style={styles.paragraph}>
                        Your payment methods securely remain encrypted within the application. For data deletion requests, you can email our compliance team.
                    </Text>
                </View>
            );
            break;
        case 'terms':
            title = 'Terms & Conditions';
            content = (
                <View style={styles.legalContent}>
                    <Text style={styles.heading}>1. Service Agreement</Text>
                    <Text style={styles.paragraph}>By creating an account, you agree to follow Kabadi Man's instructions for sorting materials effectively prior to pickup.</Text>
                    <Text style={styles.heading}>2. Pricing Variations</Text>
                    <Text style={styles.paragraph}>The rates shown on our platform are indicative. Market rates fluctuate. Kabadi Man reserves the right to present a final quote evaluated at point of pickup.</Text>
                    <Text style={styles.heading}>3. User Conduct</Text>
                    <Text style={styles.paragraph}>Users confirm materials submitted for recycling do not comprise environmentally hazardous unverified materials exceeding legal tolerance.</Text>
                </View>
            );
            break;
        case 'content-policy':
            title = 'Content Policy';
            content = (
                <View style={styles.legalContent}>
                    <Text style={styles.paragraph}>All educational material embedded into the App remains the intellectual property of Kabadi Man.</Text>
                    <Text style={styles.paragraph}>The user may not extract or re-publish our pricing algorithm or scraping rates publicly.</Text>
                </View>
            );
            break;
        default:
            title = 'Information';
            break;
    }

    return (
        <>
            <AppHeader title={title} showBack />
            <ScreenContainer scrollable contentContainerStyle={styles.container}>
                {content}
            </ScreenContainer>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: theme.spacing.lg,
    },
    placeholderText: {
        fontSize: theme.typography.sizes.md,
        color: theme.colors.textSecondary,
        textAlign: 'center',
        marginTop: theme.spacing.xl,
        lineHeight: 24,
    },
    legalContent: {
        marginTop: theme.spacing.md,
    },
    heading: {
        fontSize: theme.typography.sizes.lg,
        fontWeight: 'bold',
        color: theme.colors.text,
        marginTop: theme.spacing.md,
        marginBottom: theme.spacing.sm,
    },
    paragraph: {
        fontSize: theme.typography.sizes.md,
        color: theme.colors.textSecondary,
        lineHeight: 24,
        marginBottom: theme.spacing.md,
    }
});
