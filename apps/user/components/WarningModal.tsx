import React, { useEffect, useRef } from 'react';
import { Animated, Image, Modal, StyleSheet, Text, TouchableOpacity, View, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../utils/theme';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

interface WarningModalProps {
    visible: boolean;
    onDismiss: () => void;
}

const RULES = [
    {
        image: require('../assets/images/rules/scrap_rates.png'),
        text: 'We buy only in scrap rates',
        bgColor: '#FFF8E1',
    },
    {
        image: require('../assets/images/rules/no_wood.png'),
        text: 'We do not buy Wood',
        bgColor: '#FFF3E0',
    },
    {
        image: require('../assets/images/rules/no_glass.png'),
        text: 'We do not buy Glass',
        bgColor: '#FFF3E0',
    },
    {
        image: require('../assets/images/rules/no_clothes.png'),
        text: 'We do not buy Clothes/Textile Material',
        bgColor: '#FFF3E0',
    },
    {
        image: require('../assets/images/rules/weight_scale.png'),
        text: 'Free pickup only above 15 kg',
        bgColor: '#FFF8E1',
    },
];

export function WarningModal({ visible, onDismiss }: WarningModalProps) {
    const slideAnim = useRef(new Animated.Value(SCREEN_HEIGHT)).current;
    const overlayAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        if (visible) {
            Animated.parallel([
                Animated.spring(slideAnim, {
                    toValue: 0,
                    useNativeDriver: true,
                    damping: 22,
                    stiffness: 180,
                }),
                Animated.timing(overlayAnim, {
                    toValue: 1,
                    duration: 300,
                    useNativeDriver: true,
                }),
            ]).start();
        }
    }, [visible]);

    const handleDismiss = () => {
        Animated.parallel([
            Animated.timing(slideAnim, {
                toValue: SCREEN_HEIGHT,
                duration: 300,
                useNativeDriver: true,
            }),
            Animated.timing(overlayAnim, {
                toValue: 0,
                duration: 250,
                useNativeDriver: true,
            }),
        ]).start(() => onDismiss());
    };

    return (
        <Modal transparent visible={visible} animationType="none" statusBarTranslucent>
            <View style={styles.container}>
                <Animated.View style={[styles.overlay, { opacity: overlayAnim }]} />

                <Animated.View
                    style={[
                        styles.sheet,
                        { transform: [{ translateY: slideAnim }] },
                    ]}
                >
                    {/* Handle */}
                    <View style={styles.handle} />

                    {/* Title */}
                    <Text style={styles.title}>Please keep in mind</Text>

                    {/* Rule Cards */}
                    {RULES.map((rule, i) => (
                        <View
                            key={i}
                            style={[styles.ruleCard, { backgroundColor: rule.bgColor }]}
                        >
                            <Image
                                source={rule.image}
                                style={styles.ruleImage}
                                resizeMode="contain"
                            />
                            <Text style={styles.ruleText}>{rule.text}</Text>
                        </View>
                    ))}

                    {/* CTA */}
                    <TouchableOpacity
                        style={styles.ctaBtn}
                        onPress={handleDismiss}
                        activeOpacity={0.85}
                    >
                        <Text style={styles.ctaText}>Okay, I understand</Text>
                    </TouchableOpacity>
                </Animated.View>
            </View>
        </Modal>
    );
}

export const WARNING_RULES = RULES;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.45)',
    },
    sheet: {
        backgroundColor: '#FAFAFA',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        paddingHorizontal: 20,
        paddingTop: 12,
        paddingBottom: 36,
        maxHeight: SCREEN_HEIGHT * 0.85,
    },
    handle: {
        width: 36,
        height: 4,
        borderRadius: 2,
        backgroundColor: '#D0D0D0',
        alignSelf: 'center',
        marginBottom: 20,
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
        color: '#111',
        textAlign: 'center',
        marginBottom: 20,
    },
    ruleCard: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 14,
        padding: 14,
        marginBottom: 10,
        gap: 14,
    },
    ruleImage: {
        width: 64,
        height: 64,
        borderRadius: 10,
    },
    ruleText: {
        flex: 1,
        fontSize: 15,
        fontWeight: '600',
        color: '#222',
        lineHeight: 22,
    },
    ctaBtn: {
        backgroundColor: theme.colors.primary,
        borderRadius: 14,
        paddingVertical: 16,
        alignItems: 'center',
        marginTop: 12,
    },
    ctaText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FFFFFF',
    },
});
