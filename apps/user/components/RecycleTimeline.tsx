import { StyleSheet, Text, View } from 'react-native';
import { ScrapProcessStep } from '../data/scrapData';
import { theme } from '../utils/theme';

interface RecycleTimelineProps {
    steps: ScrapProcessStep[];
}

export const RecycleTimeline = ({ steps }: RecycleTimelineProps) => {
    return (
        <View style={styles.container}>
            {steps.map((step, index) => (
                <View key={step.id} style={styles.stepContainer}>
                    <View style={styles.timelineIndicators}>
                        <View style={styles.dot} />
                        {index < steps.length - 1 ? <View style={styles.line} /> : null}
                    </View>
                    <View style={styles.content}>
                        <Text style={styles.title}>{step.title}</Text>
                        <Text style={styles.description}>{step.description}</Text>
                    </View>
                </View>
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        paddingVertical: theme.spacing.sm,
    },
    stepContainer: {
        flexDirection: 'row',
        marginBottom: theme.spacing.md,
    },
    timelineIndicators: {
        alignItems: 'center',
        marginRight: theme.spacing.md,
        width: 20,
    },
    dot: {
        width: 16,
        height: 16,
        borderRadius: 8,
        backgroundColor: theme.colors.primary,
        zIndex: 2,
    },
    line: {
        width: 2,
        flex: 1,
        backgroundColor: theme.colors.border,
        marginTop: -4,
        marginBottom: -8,
        zIndex: 1,
    },
    content: {
        flex: 1,
        paddingBottom: theme.spacing.sm,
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
    }
});
