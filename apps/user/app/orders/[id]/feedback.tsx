import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { AppButton } from '../../../components/AppButton';
import { AppHeader } from '../../../components/AppHeader';
import { RatingStars } from '../../../components/RatingStars';
import { ScreenContainer } from '../../../components/ScreenContainer';
import { Order, orderService } from '../../../services/orderService';
import { theme } from '../../../utils/theme';

export default function FeedbackScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const [order, setOrder] = useState<Order | null>(null);
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (id) {
            orderService.getOrderById(id).then(setOrder);
        }
    }, [id]);

    const handleSubmit = async () => {
        if (!id) return;
        setLoading(true);
        try {
            await orderService.addFeedback(id, { rating, comment });
            router.back();
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    if (!order) return null;

    if (order.feedback) {
        return (
            <>
                <AppHeader title="Feedback" showBack />
                <ScreenContainer contentContainerStyle={styles.centerContainer}>
                    <Text style={styles.thankYouTitle}>Feedback Received!</Text>
                    <RatingStars rating={order.feedback.rating} disabled onChange={() => { }} />
                    {order.feedback.comment ? (
                        <Text style={styles.thankYouComment}>{order.feedback.comment}</Text>
                    ) : null}
                    <AppButton
                        title="Go Back"
                        onPress={() => router.back()}
                        style={styles.backBtn}
                        variant="outline"
                    />
                </ScreenContainer>
            </>
        );
    }

    return (
        <>
            <AppHeader title="Give Feedback" showBack />
            <ScreenContainer scrollable contentContainerStyle={styles.container}>
                <View style={styles.card}>
                    <Text style={styles.title}>How was your experience?</Text>
                    <Text style={styles.subtitle}>Order {order.id}</Text>

                    <View style={styles.ratingContainer}>
                        <RatingStars rating={rating} onChange={setRating} />
                    </View>

                    <Text style={styles.label}>Share your thoughts (Optional)</Text>
                    <TextInput
                        style={styles.textArea}
                        multiline
                        numberOfLines={4}
                        placeholder="Tell us what you liked or how we can improve..."
                        placeholderTextColor={theme.colors.textSecondary}
                        value={comment}
                        onChangeText={setComment}
                    />

                    <AppButton
                        title="Submit Feedback"
                        onPress={handleSubmit}
                        loading={loading}
                        disabled={rating === 0}
                        style={styles.submitBtn}
                    />
                </View>
            </ScreenContainer>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: theme.spacing.lg,
    },
    card: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.lg,
        padding: theme.spacing.xl,
        borderWidth: 1,
        borderColor: theme.colors.border,
        ...theme.shadows.sm,
    },
    title: {
        fontSize: theme.typography.sizes.xl,
        fontWeight: 'bold',
        color: theme.colors.text,
        textAlign: 'center',
        marginBottom: theme.spacing.xs,
    },
    subtitle: {
        fontSize: theme.typography.sizes.sm,
        color: theme.colors.textSecondary,
        textAlign: 'center',
        marginBottom: theme.spacing.xl,
    },
    ratingContainer: {
        marginVertical: theme.spacing.xl,
        alignItems: 'center',
    },
    label: {
        fontSize: theme.typography.sizes.sm,
        fontWeight: 'bold',
        color: theme.colors.text,
        marginBottom: theme.spacing.sm,
    },
    textArea: {
        backgroundColor: theme.colors.surface,
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderRadius: theme.borderRadius.md,
        padding: theme.spacing.md,
        fontSize: theme.typography.sizes.md,
        color: theme.colors.text,
        textAlignVertical: 'top',
        minHeight: 120,
        marginBottom: theme.spacing.xl,
    },
    submitBtn: {
        marginTop: theme.spacing.md,
    },
    centerContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: theme.spacing.xl,
    },
    thankYouTitle: {
        fontSize: theme.typography.sizes.xxl,
        fontWeight: 'bold',
        color: theme.colors.primary,
        marginBottom: theme.spacing.lg,
        textAlign: 'center',
    },
    thankYouComment: {
        marginTop: theme.spacing.xl,
        fontSize: theme.typography.sizes.md,
        color: theme.colors.textSecondary,
        fontStyle: 'italic',
        textAlign: 'center',
    },
    backBtn: {
        marginTop: theme.spacing.xxl,
        width: '100%',
    }
});
