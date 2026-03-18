import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { AppButton } from '../components/AppButton';
import { ScreenContainer } from '../components/ScreenContainer';
import { useAppStore } from '../store';
import { theme } from '../utils/theme';

export default function OnboardingScreen() {
    const router = useRouter();
    const { completeOnboarding } = useAppStore();
    const fadeIn = useRef(new Animated.Value(0)).current;
    const leafRotation = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(fadeIn, { toValue: 1, duration: 700, useNativeDriver: true }).start();
        Animated.loop(
            Animated.sequence([
                Animated.timing(leafRotation, { toValue: 1, duration: 4000, useNativeDriver: true }),
                Animated.timing(leafRotation, { toValue: 0, duration: 4000, useNativeDriver: true }),
            ])
        ).start();
    }, [fadeIn, leafRotation]);

    const rotate = leafRotation.interpolate({
        inputRange: [0, 1],
        outputRange: ['-12deg', '12deg'],
    });

    return (
        <LinearGradient
            colors={theme.gradients.hero as any}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.gradient}
        >
            <ScreenContainer scrollable={false} statusBarStyle="light" contentContainerStyle={styles.container}>
                <View style={styles.decor1} />
                <View style={styles.decor2} />

                <Animated.View style={[styles.iconWrap, { opacity: fadeIn, transform: [{ rotate }] }]}>
                    <Ionicons name="leaf" size={80} color="rgba(255,255,255,0.25)" />
                </Animated.View>

                <Animated.View style={[styles.textBlock, { opacity: fadeIn }]}>
                    <Text style={styles.title}>Kabadiman</Text>
                    <Text style={styles.subtitle}>
                        Turn your scrap into value. Schedule a doorstep pickup with verified recycling partners.
                    </Text>
                </Animated.View>

                <Animated.View style={[styles.cta, { opacity: fadeIn }]}>
                    <AppButton
                        title="Get Started"
                        onPress={() => {
                            // @ts-ignore
                            router.replace('/(auth)');
                        }}
                        variant="secondary"
                        size="lg"
                        icon="arrow-forward"
                        iconPosition="right"
                        fullWidth
                    />
                </Animated.View>
            </ScreenContainer>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    gradient: {
        flex: 1,
    },
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'transparent',
    },
    decor1: {
        position: 'absolute',
        width: 240,
        height: 240,
        borderRadius: 120,
        backgroundColor: 'rgba(255,255,255,0.05)',
        top: -60,
        right: -60,
    },
    decor2: {
        position: 'absolute',
        width: 140,
        height: 140,
        borderRadius: 70,
        backgroundColor: 'rgba(255,255,255,0.04)',
        bottom: 100,
        left: -40,
    },
    iconWrap: {
        marginBottom: theme.spacing.xxl,
    },
    textBlock: {
        alignItems: 'center',
        marginBottom: theme.spacing.xxxl,
    },
    title: {
        fontSize: theme.typography.sizes.xxxl,
        fontWeight: '800',
        color: theme.colors.white,
        marginBottom: theme.spacing.md,
        letterSpacing: -0.5,
    },
    subtitle: {
        fontSize: theme.typography.sizes.md,
        color: 'rgba(255,255,255,0.85)',
        textAlign: 'center',
        lineHeight: 24,
        maxWidth: 300,
    },
    cta: {
        width: '100%',
    },
});
