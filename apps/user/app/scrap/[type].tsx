import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AppHeader } from '../../components/AppHeader';
import { CircularProgress } from '../../components/CircularProgress';
import { FooterBrand } from '../../components/FooterBrand';
import { RoadmapStepper } from '../../components/RoadmapStepper';
import { ScreenContainer } from '../../components/ScreenContainer';
import { scrapData, ScrapData } from '../../data/scrapData';
import { theme } from '../../utils/theme';

export default function ScrapDetailScreen() {
    const { type } = useLocalSearchParams<{ type: string }>();

    const data: ScrapData | undefined = scrapData[type || 'plastic'];

    if (!data) {
        return (
            <>
                <AppHeader title="Not Found" showBack />
                <ScreenContainer>
                    <Text>Scrap type not found.</Text>
                </ScreenContainer>
            </>
        );
    }

    // Static mapping of icons for the timeline to appear realistic
    const stepperData = data.processSteps.map((step, index) => {
        let icon: keyof typeof Ionicons.glyphMap = 'cube-outline';
        if (index === 0) icon = 'bicycle-outline'; // Collection
        if (index === 1) icon = 'funnel-outline'; // Sorting
        if (index === 2) icon = 'water-outline'; // Cleaning / Processing
        if (index === 3) icon = 'cog-outline'; // Manufacturing

        return {
            title: step.title,
            description: step.description,
            icon
        };
    });

    return (
        <>
            <AppHeader title={data.title} showBack />
            <ScreenContainer scrollable contentContainerStyle={styles.container}>
                {/* 1. Hero Illustration & Stats */}
                <View style={styles.heroSection}>
                    <View style={styles.heroImagePlaceholder}>
                        <Ionicons name="leaf-outline" size={80} color={theme.colors.primary} style={{ opacity: 0.5 }} />
                        <Text style={styles.heroTitle}>{data.title}</Text>
                        <Text style={styles.heroSubtitle}>{data.subtitle}</Text>
                    </View>

                    <View style={styles.statsCard}>
                        <Text style={styles.statsTitle}>Total scrap generated in India</Text>
                        <Text style={styles.statsValue}>{data.totalGenerated}</Text>
                    </View>

                    <View style={styles.progressContainer}>
                        <CircularProgress
                            value={parseInt(data.recycleRate)}
                            label="Recycle Rate"
                        />
                    </View>
                </View>

                {/* 2. Types of Scrap Generated */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>What counts as {data.title}?</Text>
                    <View style={styles.grid}>
                        {data.types.map((type) => (
                            <View key={type.id} style={styles.typeCard}>
                                <Ionicons name="cube-outline" size={20} color={theme.colors.primary} style={styles.typeIcon} />
                                <View>
                                    <Text style={styles.typeName}>{type.name}</Text>
                                    <Text style={styles.typePrice}>{type.price}/{type.unit}</Text>
                                </View>
                            </View>
                        ))}
                    </View>
                </View>

                {/* 3. Recycling Roadmap */}
                <View style={[styles.section, styles.highlightSection]}>
                    <Text style={styles.sectionTitle}>The Recycling Roadmap</Text>
                    <RoadmapStepper steps={stepperData} />
                </View>

                {/* 4. Why Recycling Matters (Impact) */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Why Recycling {data.title} Matters</Text>

                    <View style={styles.impactGrid}>
                        <View style={styles.impactCard}>
                            <Ionicons name="earth" size={28} color={theme.colors.success} />
                            <Text style={styles.impactTitle}>Land Pollution</Text>
                            <Text style={styles.impactDesc}>Reduces landfill waste significantly</Text>
                        </View>

                        <View style={styles.impactCard}>
                            <Ionicons name="flash" size={28} color="#FFB300" />
                            <Text style={styles.impactTitle}>Energy Saved</Text>
                            <Text style={styles.impactDesc}>Conserves energy in production</Text>
                        </View>

                        <View style={styles.impactCard}>
                            <Ionicons name="cloud-outline" size={28} color="#039BE5" />
                            <Text style={styles.impactTitle}>CO₂ Reduction</Text>
                            <Text style={styles.impactDesc}>Lowers greenhouse gas emissions</Text>
                        </View>

                        <View style={styles.impactCard}>
                            <Ionicons name="leaf-outline" size={28} color={theme.colors.primary} />
                            <Text style={styles.impactTitle}>Resources</Text>
                            <Text style={styles.impactDesc}>Preserves natural raw materials</Text>
                        </View>
                    </View>
                </View>

                {/* 5. End Products Pill Container */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Reborn As</Text>
                    <View style={styles.pillContainer}>
                        {data.recyclableInto.map((item, index) => (
                            <View key={index} style={styles.pill}>
                                <Text style={styles.pillText}>{item}</Text>
                            </View>
                        ))}
                    </View>
                </View>

                <FooterBrand />
            </ScreenContainer>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: theme.spacing.md,
    },
    heroSection: {
        marginBottom: theme.spacing.xl,
    },
    heroImagePlaceholder: {
        backgroundColor: `${theme.colors.primary}10`,
        borderRadius: theme.borderRadius.lg,
        padding: theme.spacing.xxl,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: theme.spacing.lg,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    heroTitle: {
        fontSize: theme.typography.sizes.xxl,
        fontWeight: '900',
        color: theme.colors.primary,
        marginTop: theme.spacing.md,
        textAlign: 'center',
    },
    heroSubtitle: {
        fontSize: theme.typography.sizes.sm,
        color: theme.colors.textSecondary,
        textAlign: 'center',
        marginTop: theme.spacing.xs,
    },
    statsCard: {
        backgroundColor: theme.colors.surface,
        padding: theme.spacing.lg,
        borderRadius: theme.borderRadius.md,
        alignItems: 'center',
        marginBottom: theme.spacing.md,
        borderWidth: 1,
        borderColor: theme.colors.border,
        ...theme.shadows.sm,
    },
    statsTitle: {
        fontSize: theme.typography.sizes.sm,
        color: theme.colors.textSecondary,
        marginBottom: theme.spacing.xs,
    },
    statsValue: {
        fontSize: theme.typography.sizes.xl,
        fontWeight: 'bold',
        color: theme.colors.primary,
    },
    progressContainer: {
        alignItems: 'center',
        paddingVertical: theme.spacing.md,
    },
    section: {
        marginBottom: theme.spacing.xl,
    },
    sectionTitle: {
        fontSize: theme.typography.sizes.lg,
        fontWeight: 'bold',
        color: theme.colors.text,
        marginBottom: theme.spacing.lg,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: theme.spacing.sm,
    },
    typeCard: {
        width: '48%',
        backgroundColor: theme.colors.surface,
        padding: theme.spacing.md,
        borderRadius: theme.borderRadius.md,
        borderWidth: 1,
        borderColor: theme.colors.border,
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    typeIcon: {
        marginRight: theme.spacing.sm,
        marginTop: 2,
    },
    typeName: {
        fontSize: theme.typography.sizes.sm,
        fontWeight: '600',
        color: theme.colors.text,
        marginBottom: 2,
        flexWrap: 'wrap',
    },
    typePrice: {
        fontSize: theme.typography.sizes.xs,
        color: theme.colors.primary,
        fontWeight: 'bold',
    },
    highlightSection: {
        backgroundColor: `${theme.colors.primary}05`,
        padding: theme.spacing.lg,
        borderRadius: theme.borderRadius.lg,
        borderWidth: 1,
        borderColor: `${theme.colors.primary}20`,
    },
    impactGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: theme.spacing.md,
    },
    impactCard: {
        width: '47%',
        backgroundColor: theme.colors.surface,
        padding: theme.spacing.md,
        borderRadius: theme.borderRadius.md,
        borderWidth: 1,
        borderColor: `${theme.colors.success}30`,
        alignItems: 'center',
    },
    impactTitle: {
        fontSize: theme.typography.sizes.sm,
        fontWeight: 'bold',
        color: theme.colors.text,
        marginTop: theme.spacing.sm,
        marginBottom: 4,
        textAlign: 'center',
    },
    impactDesc: {
        fontSize: 10,
        color: theme.colors.textSecondary,
        textAlign: 'center',
        lineHeight: 14,
    },
    pillContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: theme.spacing.sm,
    },
    pill: {
        backgroundColor: theme.colors.primary + '15',
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.sm,
        borderRadius: theme.borderRadius.full,
        borderWidth: 1,
        borderColor: theme.colors.primary + '30',
    },
    pillText: {
        color: theme.colors.primary,
        fontWeight: '600',
        fontSize: theme.typography.sizes.sm,
    }
});
