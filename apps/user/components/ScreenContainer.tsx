import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../utils/theme';

interface ScreenContainerProps {
    children: React.ReactNode;
    style?: ViewStyle;
    scrollable?: boolean;
    contentContainerStyle?: ViewStyle;
    gradientBackground?: boolean;
    statusBarStyle?: 'dark' | 'light';
}

export const ScreenContainer = ({
    children,
    style,
    scrollable = true,
    contentContainerStyle,
    gradientBackground = false,
    statusBarStyle = 'dark',
}: ScreenContainerProps) => {
    const Wrapper = gradientBackground ? LinearGradient : View;
    const wrapperProps = gradientBackground
        ? {
            colors: theme.gradients.hero as any,
            start: { x: 0, y: 0 },
            end: { x: 1, y: 1 },
            style: [styles.container, style],
        }
        : { style: [styles.container, style] };

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar style={statusBarStyle} />
            <Wrapper {...wrapperProps as any}>
                <KeyboardAvoidingView
                    style={styles.keyboardView}
                    behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                >
                    {scrollable ? (
                        <ScrollView
                            style={styles.wrapper}
                            contentContainerStyle={[styles.scrollContent, contentContainerStyle]}
                            showsVerticalScrollIndicator={false}
                            keyboardShouldPersistTaps="handled"
                        >
                            {children}
                        </ScrollView>
                    ) : (
                        <View style={[styles.fixedContent, contentContainerStyle]}>
                            {children}
                        </View>
                    )}
                </KeyboardAvoidingView>
            </Wrapper>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    keyboardView: {
        flex: 1,
    },
    wrapper: {
        flex: 1,
    },
    scrollContent: {
        padding: theme.layout.screenPadding,
        flexGrow: 1,
    },
    fixedContent: {
        flex: 1,
        padding: theme.layout.screenPadding,
    },
});
