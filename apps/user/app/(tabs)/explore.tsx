import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef } from 'react';
import { Animated, Image, ImageSourcePropType, StyleSheet, Text, View } from 'react-native';
import { AnimatedPressable } from '../../components/AnimatedPressable';
import { ScreenContainer } from '../../components/ScreenContainer';
import { Header } from '../../components/ui/Header';
import { scrapData } from '../../data/scrapData';
import { theme } from '../../utils/theme';
import { useRouter } from 'expo-router';

const CATEGORY_IMAGES: Record<string, ImageSourcePropType> = {
    paper: require('../../assets/images/scrap/paper.png'),
    plastic: require('../../assets/images/scrap/plastic.png'),
    metal: require('../../assets/images/scrap/metal.png'),
    'e-waste': require('../../assets/images/scrap/ewaste_kg.png'),
};

const CATEGORY_COLORS: Record<string, { bg: string; accent: string }> = {
    paper: { bg: '#FFF8E1', accent: '#4CAF50' },
    plastic: { bg: '#E3F2FD', accent: '#2196F3' },
    metal: { bg: '#FFF3E0', accent: '#FF6D00' },
    'e-waste': { bg: '#F3E5F5', accent: '#9C27B0' },
};

export default function ExploreScreen() {
    const router = useRouter();
    const fadeIn = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(fadeIn, { toValue: 1, duration: 500, useNativeDriver: true }).start();
    }, []);

    const categories = Object.entries(scrapData);

    return (
        <>
            <Header title="Explore" />
            <ScreenContainer scrollable contentContainerStyle={styles.container}>
                {/* Hero */}
                <LinearGradient
                    colors={theme.gradients.hero as any}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.hero}
                >
                    <View style={styles.heroDecor1} />
                    <View style={styles.heroDecor2} />
                    <Ionicons name="leaf" size={28} color="rgba(255,255,255,0.3)" />
                    <Text style={styles.heroTitle}>Know Your Scrap</Text>
                    <Text style={styles.heroSub}>
                        Learn about different materials, their recycling process, and environmental impact.
                    </Text>
                </LinearGradient>

                {/* Category Cards */}
                <Animated.View style={[styles.list, { opacity: fadeIn }]}>
                    {categories.map(([key, data], index) => {
                        const colors = CATEGORY_COLORS[key] || { bg: '#F5F5F5', accent: '#666' };
                        const image = CATEGORY_IMAGES[key];

                        return (
                            <AnimatedPressable
                                key={key}
                                style={styles.card}
                                onPress={() => router.push(`/scrap/${key}` as any)}
                            >
                                <View style={[styles.cardImageWrap, { backgroundColor: colors.bg }]}>
                                    {image ? (
                                        <Image source={image} style={styles.cardImage} resizeMode="contain" />
                                    ) : (
                                        <Ionicons name="cube-outline" size={36} color={colors.accent} />
                                    )}
                                </View>
                                <View style={styles.cardContent}>
                                    <Text style={styles.cardTitle}>{data.title}</Text>
                                    <Text style={styles.cardSub} numberOfLines={1}>{data.subtitle}</Text>
                                    <View style={styles.cardMeta}>
                                        <View style={[styles.metaBadge, { backgroundColor: colors.accent + '12' }]}>
                                            <Text style={[styles.metaText, { color: colors.accent }]}>
                                                {data.types.length} items
                                            </Text>
                                        </View>
                                        <View style={[styles.metaBadge, { backgroundColor: colors.accent + '12' }]}>
                                            <Text style={[styles.metaText, { color: colors.accent }]}>
                                                {data.recycleRate} recycled
                                            </Text>
                                        </View>
                                    </View>
                                </View>
                                <Ionicons name="chevron-forward" size={20} color="#CCC" />
                            </AnimatedPressable>
                        );
                    })}
                </Animated.View>

                {/* Eco Facts */}
                <View style={styles.factsSection}>
                    <Text style={styles.factsTitle}>Did You Know?</Text>
                    {[
                        { icon: 'earth-outline', text: 'Recycling 1 ton of paper saves 17 trees', color: '#4CAF50' },
                        { icon: 'flash-outline', text: 'Recycling aluminum saves 95% energy', color: '#FF9800' },
                        { icon: 'water-outline', text: 'Plastic takes 450+ years to decompose', color: '#2196F3' },
                    ].map((fact, i) => (
                        <View key={i} style={styles.factCard}>
                            <View style={[styles.factIcon, { backgroundColor: fact.color + '15' }]}>
                                <Ionicons name={fact.icon as any} size={20} color={fact.color} />
                            </View>
                            <Text style={styles.factText}>{fact.text}</Text>
                        </View>
                    ))}
                </View>

                <View style={{ height: theme.layout.tabBarHeight + theme.layout.tabBarMargin + 20 }} />
            </ScreenContainer>
        </>
    );
}

const styles = StyleSheet.create({
    container: { padding: 0 },

    // Hero
    hero: {
        margin: 16,
        borderRadius: 18,
        padding: 20,
        paddingVertical: 24,
        overflow: 'hidden',
    },
    heroDecor1: { position: 'absolute', width: 120, height: 120, borderRadius: 60, backgroundColor: 'rgba(255,255,255,0.06)', top: -30, right: -30 },
    heroDecor2: { position: 'absolute', width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(255,255,255,0.04)', bottom: -20, left: 20 },
    heroTitle: { fontSize: 20, fontWeight: '800', color: '#FFF', marginTop: 8, letterSpacing: -0.3 },
    heroSub: { fontSize: 13, color: 'rgba(255,255,255,0.8)', marginTop: 6, lineHeight: 20 },

    // List
    list: { paddingHorizontal: 16, gap: 12 },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF',
        borderRadius: 16,
        padding: 14,
        borderWidth: 1,
        borderColor: '#F0F0F0',
        gap: 14,
    },
    cardImageWrap: {
        width: 64,
        height: 64,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
    },
    cardImage: { width: 56, height: 56 },
    cardContent: { flex: 1 },
    cardTitle: { fontSize: 16, fontWeight: '700', color: '#111' },
    cardSub: { fontSize: 12, color: '#888', marginTop: 2 },
    cardMeta: { flexDirection: 'row', gap: 8, marginTop: 8 },
    metaBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10 },
    metaText: { fontSize: 10, fontWeight: '700' },

    // Facts
    factsSection: { paddingHorizontal: 16, marginTop: 28 },
    factsTitle: { fontSize: 18, fontWeight: '800', color: '#111', marginBottom: 12, letterSpacing: -0.2 },
    factCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF',
        borderRadius: 14,
        padding: 14,
        marginBottom: 8,
        gap: 12,
        borderWidth: 1,
        borderColor: '#F0F0F0',
    },
    factIcon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
    factText: { flex: 1, fontSize: 13, fontWeight: '600', color: '#333', lineHeight: 19 },
});
