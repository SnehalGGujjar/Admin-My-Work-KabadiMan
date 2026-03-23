import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../utils/theme';

interface Step {
    icon: keyof typeof Ionicons.glyphMap;
    title: string;
    description: string;
}

interface RoadmapStepperProps {
    steps: Step[];
}

export const RoadmapStepper = ({ steps }: RoadmapStepperProps) => {
    return (
        <View style={styles.container}>
            {steps.map((step, index) => {
                const isLast = index === steps.length - 1;
                return (
                    <View key={index} style={styles.stepContainer}>
                        <View style={styles.iconColumn}>
                            <View style={styles.iconCircle}>
                                <Ionicons name={step.icon} size={24} color={theme.colors.primary} />
                            </View>
                            {!isLast ? <View style={styles.line} /> : null}
                        </View>

                        <View style={styles.contentColumn}>
                            <Text style={styles.stepNumber}>0{index + 1}</Text>
                            <Text style={styles.title}>{step.title}</Text>
                            <Text style={styles.description}>{step.description}</Text>
                        </View>
                    </View>
                );
            })}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        paddingVertical: theme.spacing.md,
    },
    stepContainer: {
        flexDirection: 'row',
        minHeight: 80,
    },
    iconColumn: {
        alignItems: 'center',
        marginRight: theme.spacing.md,
        width: 40,
    },
    iconCircle: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: `${theme.colors.primary}15`,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: `${theme.colors.primary}30`,
        zIndex: 2,
    },
    line: {
        width: 2,
        flex: 1,
        backgroundColor: theme.colors.border,
        marginVertical: -5,
        zIndex: 1,
    },
    contentColumn: {
        flex: 1,
        paddingBottom: theme.spacing.xl,
        paddingTop: 4,
    },
    stepNumber: {
        fontSize: theme.typography.sizes.xs,
        fontWeight: 'bold',
        color: theme.colors.primary,
        letterSpacing: 1,
        marginBottom: 2,
    },
    title: {
        fontSize: theme.typography.sizes.md,
        fontWeight: 'bold',
        color: theme.colors.text,
        marginBottom: 4,
    },
    description: {
        fontSize: theme.typography.sizes.sm,
        color: theme.colors.textSecondary,
        lineHeight: 20,
    }
});
