import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../utils/theme';

interface OTPDisplayProps {
    otp: string;
}

export const OTPDisplay = ({ otp }: OTPDisplayProps) => {
    return (
        <View style={styles.container}>
            {otp.split('').map((char, idx) => (
                <View key={idx} style={styles.box}>
                    <Text style={styles.text}>{char}</Text>
                </View>
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: theme.spacing.sm,
        marginVertical: theme.spacing.lg,
    },
    box: {
        width: 50,
        height: 60,
        backgroundColor: theme.colors.surface,
        borderWidth: 1,
        borderColor: theme.colors.primary,
        borderRadius: theme.borderRadius.md,
        alignItems: 'center',
        justifyContent: 'center',
        ...theme.shadows.sm,
    },
    text: {
        fontSize: theme.typography.sizes.xxl,
        fontWeight: 'bold',
        color: theme.colors.primary,
    },
});
