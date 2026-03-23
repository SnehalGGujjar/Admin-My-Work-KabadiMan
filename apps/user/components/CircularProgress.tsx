import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../utils/theme';

interface CircularProgressProps {
    value: number; // 0-100
    size?: number;
    strokeWidth?: number;
    color?: string;
    label?: string;
}

export const CircularProgress = ({
    value,
    size = 120,
    strokeWidth = 12,
    color = theme.colors.primary,
    label
}: CircularProgressProps) => {
    return (
        <View style={[styles.container, { width: size, height: size }]}>
            <View style={[styles.outerCircle, {
                width: size,
                height: size,
                borderRadius: size / 2,
                borderWidth: strokeWidth,
                borderColor: theme.colors.border
            }]}>
                <View style={[styles.innerContent]}>
                    <Text style={styles.valueText}>{value}%</Text>
                    {label ? <Text style={styles.labelText}>{label}</Text> : null}
                </View>
            </View>
            {/* Note: React Native vanilla CLI doesn't have an easy circular progress bar drawing without SVG, 
                so using a mock styled outer ring with fixed green left/right borders for demo 
                since 'react-native-svg' might not be installed. */}
            <View style={[
                styles.progressRing,
                {
                    width: size,
                    height: size,
                    borderRadius: size / 2,
                    borderWidth: strokeWidth,
                    borderLeftColor: color,
                    borderTopColor: value > 25 ? color : 'transparent',
                    borderRightColor: value > 50 ? color : 'transparent',
                    borderBottomColor: value > 75 ? color : 'transparent',
                    transform: [{ rotate: '45deg' }]
                }
            ]} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
    },
    outerCircle: {
        alignItems: 'center',
        justifyContent: 'center',
        position: 'absolute',
    },
    innerContent: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    valueText: {
        fontSize: theme.typography.sizes.xl,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    labelText: {
        fontSize: theme.typography.sizes.xs,
        color: theme.colors.textSecondary,
        marginTop: 4,
    },
    progressRing: {
        position: 'absolute',
        borderLeftColor: 'transparent',
        borderTopColor: 'transparent',
        borderRightColor: 'transparent',
        borderBottomColor: 'transparent',
    }
});
