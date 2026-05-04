import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useRef, useEffect } from 'react';
import { Animated, Image, ImageSourcePropType, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { scrapData } from '../../data/scrapData';
import { theme } from '../../utils/theme';

const CATEGORY_IMAGES: Record<string, ImageSourcePropType> = {
    paper: require('../../assets/images/scrap/paper.png'),
    plastic: require('../../assets/images/scrap/plastic.png'),
    metal: require('../../assets/images/scrap/metal.png'),
    'e-waste': require('../../assets/images/scrap/ewaste_kg.png'),
};

const CATEGORY_COLORS: Record<string, { primary: string; light: string; gradient: string[] }> = {
    paper: { primary: '#4CAF50', light: '#E8F5E9', gradient: ['#4CAF50', '#66BB6A'] },
    plastic: { primary: '#2196F3', light: '#E3F2FD', gradient: ['#2196F3', '#42A5F5'] },
    metal: { primary: '#FF6D00', light: '#FFF3E0', gradient: ['#FF6D00', '#FF9800'] },
    'e-waste': { primary: '#9C27B0', light: '#F3E5F5', gradient: ['#9C27B0', '#AB47BC'] },
};

const STEP_COLORS = ['#4CAF50', '#2196F3', '#FF9800', '#9C27B0', '#E91E63'];

export default function ScrapDetailScreen() {
    const { type } = useLocalSearchParams<{ type: string }>();
    const router = useRouter();
    const data = scrapData[type || 'paper'];
    const colors = CATEGORY_COLORS[type || 'paper'] || CATEGORY_COLORS.paper;
    const catImage = CATEGORY_IMAGES[type || 'paper'];
    const fadeIn = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(fadeIn, { toValue: 1, duration: 500, useNativeDriver: true }).start();
    }, []);

    if (!data) {
        return (
            <View style={styles.screen}>
                <Text style={{ textAlign: 'center', marginTop: 100, fontSize: 16, color: '#999' }}>Category not found</Text>
            </View>
        );
    }

    return (
        <View style={styles.screen}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                    <Ionicons name="chevron-back" size={24} color="#111" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{data.title}</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <Animated.View style={{ opacity: fadeIn }}>

                    {/* ── Hero Image ── */}
                    {catImage && (
                        <View style={styles.heroWrap}>
                            <Image source={catImage} style={styles.heroImage} resizeMode="contain" />
                        </View>
                    )}

                    {/* ── Total Generated Stat ── */}
                    <View style={styles.statSection}>
                        <Text style={styles.statLabel}>
                            Total {type} scrap generated in{'\n'}India
                        </Text>
                        <Text style={styles.statApprox}>Approximately</Text>
                        <Text style={[styles.statNumber, { color: colors.primary }]}>
                            {data.totalGenerated}
                        </Text>
                        <Text style={styles.statUnit}>{data.totalGeneratedUnit}</Text>

                        {/* Recycle Rate Circle */}
                        <View style={styles.recycleRow}>
                            <Text style={styles.recycleLabel}>Recycled</Text>
                            <View style={[styles.recycleCircle, { borderColor: colors.primary }]}>
                                <Text style={[styles.recyclePercent, { color: colors.primary }]}>{data.recycleRate}</Text>
                            </View>
                            <Text style={styles.recycleLabel}>MIXED UP</Text>
                        </View>
                    </View>

                    {/* ── Types Grid ── */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Types of {type} scrap generated</Text>
                        <View style={styles.typesGrid}>
                            {data.types.map((item, i) => (
                                <View key={item.id} style={[styles.typeCard, { backgroundColor: colors.light }]}>
                                    <View style={[styles.typeIcon, { backgroundColor: colors.primary + '20' }]}>
                                        <Text style={[styles.typeInitial, { color: colors.primary }]}>{item.name.charAt(0)}</Text>
                                    </View>
                                    <Text style={styles.typeName}>{item.name}</Text>
                                </View>
                            ))}
                        </View>

                        {/* Note */}
                        <View style={styles.noteBox}>
                            <Text style={styles.noteText}>
                                <Text style={styles.noteBold}>Note: </Text>
                                The prices shown are for reference only. Actual rates may vary.
                            </Text>
                        </View>
                    </View>

                    {/* ── Can be recycled into ── */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Can be recycled into</Text>
                        <View style={styles.recyclableGrid}>
                            {data.recyclableInto.map((item, i) => (
                                <View key={i} style={styles.recyclableCard}>
                                    <View style={[styles.recyclableIcon, { backgroundColor: colors.light }]}>
                                        <Ionicons name="leaf-outline" size={20} color={colors.primary} />
                                    </View>
                                    <Text style={styles.recyclableName}>{item}</Text>
                                </View>
                            ))}
                        </View>
                    </View>

                    {/* ── Recycling Process ── */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Recycling process</Text>

                        {data.processSteps.map((step, i) => (
                            <View key={step.id} style={styles.processStep}>
                                {/* Connector line */}
                                {i < data.processSteps.length - 1 && (
                                    <View style={[styles.connectorLine, { backgroundColor: STEP_COLORS[i % STEP_COLORS.length] + '30' }]} />
                                )}

                                {/* Step number */}
                                <View style={[styles.stepNumberWrap, { backgroundColor: STEP_COLORS[i % STEP_COLORS.length] + '15' }]}>
                                    <Text style={[styles.stepNumber, { color: STEP_COLORS[i % STEP_COLORS.length] }]}>
                                        {String(i + 1).padStart(2, '0')}
                                    </Text>
                                </View>

                                {/* Step content */}
                                <View style={styles.stepContent}>
                                    <Text style={styles.stepLabel}>Step {i + 1}: {step.title}</Text>
                                    <Text style={styles.stepDesc}>{step.description}</Text>
                                </View>
                            </View>
                        ))}
                    </View>

                    {/* ── Harmful Effects ── */}
                    <View style={styles.section}>
                        <LinearGradient colors={['#FFF3E0', '#FFECB3']} style={styles.harmfulCard}>
                            <Text style={styles.harmfulTitle}>
                                Harmful Effects on Environment if Not Recycled
                            </Text>
                            {data.harmfulEffects.map((effect, i) => (
                                <View key={i} style={styles.harmfulRow}>
                                    <Ionicons name="alert-circle" size={16} color="#E65100" />
                                    <Text style={styles.harmfulText}>{effect}</Text>
                                </View>
                            ))}
                        </LinearGradient>
                    </View>

                    {/* ── Bottom Branding ── */}
                    <View style={styles.brandingSection}>
                        <Text style={styles.brandingName}>kabadiman<Text style={styles.brandingDot}>®</Text></Text>
                        <Text style={styles.brandingSub}>India's Scrap Collection App</Text>
                    </View>

                    <View style={{ height: 40 }} />
                </Animated.View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: '#FAFAFA' },

    // Header
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: Platform.OS === 'ios' ? 56 : 44,
        paddingBottom: 12,
        paddingHorizontal: 16,
        backgroundColor: '#FFF',
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    backBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
    headerTitle: { fontSize: 18, fontWeight: '700', color: '#111' },

    scrollContent: { paddingHorizontal: 20 },

    // Hero
    heroWrap: { alignItems: 'center', marginTop: 20, marginBottom: 10 },
    heroImage: { width: 200, height: 160 },

    // Stat
    statSection: { alignItems: 'center', paddingVertical: 24 },
    statLabel: { fontSize: 16, fontWeight: '600', color: '#333', textAlign: 'center', lineHeight: 24 },
    statApprox: { fontSize: 12, color: '#999', marginTop: 8 },
    statNumber: { fontSize: 48, fontWeight: '900', letterSpacing: -1, marginTop: 4 },
    statUnit: { fontSize: 13, color: '#888', marginTop: 2, fontWeight: '500' },
    recycleRow: { flexDirection: 'row', alignItems: 'center', gap: 16, marginTop: 20 },
    recycleLabel: { fontSize: 11, color: '#888', fontWeight: '600', textTransform: 'uppercase' },
    recycleCircle: { width: 72, height: 72, borderRadius: 36, borderWidth: 4, alignItems: 'center', justifyContent: 'center' },
    recyclePercent: { fontSize: 20, fontWeight: '900' },

    // Sections
    section: { marginTop: 28 },
    sectionTitle: { fontSize: 18, fontWeight: '800', color: '#111', marginBottom: 14, letterSpacing: -0.2 },

    // Types Grid
    typesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
    typeCard: {
        width: '31%',
        borderRadius: 12,
        padding: 12,
        alignItems: 'center',
        gap: 8,
    },
    typeIcon: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
    typeInitial: { fontSize: 18, fontWeight: '800' },
    typeName: { fontSize: 12, fontWeight: '600', color: '#333', textAlign: 'center' },

    // Note
    noteBox: { backgroundColor: '#FFF8E1', borderRadius: 10, padding: 12, marginTop: 14 },
    noteText: { fontSize: 12, color: '#795548', lineHeight: 18 },
    noteBold: { fontWeight: '700' },

    // Recyclable into
    recyclableGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
    recyclableCard: {
        width: '31%',
        borderRadius: 12,
        padding: 12,
        alignItems: 'center',
        backgroundColor: '#FFF',
        borderWidth: 1,
        borderColor: '#F0F0F0',
        gap: 6,
    },
    recyclableIcon: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
    recyclableName: { fontSize: 11, fontWeight: '600', color: '#333', textAlign: 'center', lineHeight: 15 },

    // Process Steps
    processStep: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 20,
        gap: 14,
        position: 'relative',
    },
    connectorLine: {
        position: 'absolute',
        left: 28,
        top: 56,
        width: 3,
        height: 40,
        borderRadius: 2,
    },
    stepNumberWrap: {
        width: 56,
        height: 56,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    stepNumber: { fontSize: 22, fontWeight: '900' },
    stepContent: { flex: 1, paddingTop: 4 },
    stepLabel: { fontSize: 14, fontWeight: '700', color: '#222', marginBottom: 4 },
    stepDesc: { fontSize: 13, color: '#666', lineHeight: 19 },

    // Harmful Effects
    harmfulCard: { borderRadius: 16, padding: 18 },
    harmfulTitle: { fontSize: 16, fontWeight: '800', color: '#E65100', marginBottom: 14, lineHeight: 22 },
    harmfulRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, marginBottom: 10 },
    harmfulText: { flex: 1, fontSize: 13, color: '#795548', fontWeight: '500', lineHeight: 19 },

    // Branding
    brandingSection: { alignItems: 'center', marginTop: 36 },
    brandingName: { fontSize: 22, fontWeight: '800', color: theme.colors.primary },
    brandingDot: { fontSize: 14 },
    brandingSub: { fontSize: 12, color: '#999', marginTop: 4 },
});
