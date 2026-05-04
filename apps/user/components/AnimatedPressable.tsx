import React, { useRef } from 'react';
import { Animated, Pressable, PressableProps, ViewStyle, StyleProp } from 'react-native';
import { theme } from '../utils/theme';

interface AnimatedPressableProps extends PressableProps {
    style?: StyleProp<ViewStyle>;
    scaleValue?: number;
    children: React.ReactNode;
}

export function AnimatedPressable({
    style,
    scaleValue = theme.animation.pressScale,
    children,
    onPress,
    ...props
}: AnimatedPressableProps) {
    const scaleAnim = useRef(new Animated.Value(1)).current;

    const handlePressIn = () => {
        Animated.spring(scaleAnim, {
            toValue: scaleValue,
            useNativeDriver: true,
            ...theme.animation.springBouncy,
        }).start();
    };

    const handlePressOut = () => {
        Animated.spring(scaleAnim, {
            toValue: 1,
            useNativeDriver: true,
            ...theme.animation.spring,
        }).start();
    };

    return (
        <Pressable
            onPress={onPress}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            {...props}
        >
            <Animated.View style={[style, { transform: [{ scale: scaleAnim }] }]}>
                {children}
            </Animated.View>
        </Pressable>
    );
}
