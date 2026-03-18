import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../../utils/theme';

interface OTPDisplayProps {
    otp: string;
}

export const OTPDisplay: React.FC<OTPDisplayProps> = ({ otp }) => {
    const digits = otp.split('');

    return (
        <View style={styles.container}>
            {digits.map((digit, index) => (
                <View key={index} style={styles.digitBox}>
                    <Text style={styles.digitText}>{digit}</Text>
                </View>
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginVertical: 24,
        gap: 12,
    },
    digitBox: {
        width: 60,
        height: 72,
        backgroundColor: theme.colors.surface,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1.5,
        borderColor: theme.colors.border,
    } as any,
    digitText: {
        fontSize: theme.typography.sizes.xxl,
        fontWeight: 'bold',
        color: theme.colors.primary,
    },
});
