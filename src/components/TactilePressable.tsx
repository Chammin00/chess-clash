import React, { useRef } from 'react';
import {
  Animated,
  Platform,
  Pressable,
  PressableProps,
  StyleProp,
  ViewStyle,
} from 'react-native';

const USE_NATIVE_DRIVER = Platform.OS !== 'web';

interface TactilePressableProps extends Omit<PressableProps, 'style'> {
  style?: StyleProp<ViewStyle>;
  containerStyle?: StyleProp<ViewStyle>;
  scaleTo?: number;
  children: React.ReactNode;
}

/**
 * Spring-driven tactile button wrapper enforcing calibrated micro-interaction compression
 * and instant damped rebound across iOS, Android, and Web.
 */
export const TactilePressable: React.FC<TactilePressableProps> = ({
  style,
  containerStyle,
  scaleTo = 0.96,
  disabled,
  onPressIn,
  onPressOut,
  children,
  ...rest
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const animateScale = (toValue: number) => {
    Animated.spring(scaleAnim, {
      toValue,
      stiffness: 500,
      damping: 35,
      mass: 0.8,
      useNativeDriver: USE_NATIVE_DRIVER,
    }).start();
  };

  return (
    <Pressable
      disabled={disabled}
      style={containerStyle}
      onPressIn={(e) => {
        if (!disabled) {
          animateScale(scaleTo);
        }
        onPressIn?.(e);
      }}
      onPressOut={(e) => {
        animateScale(1);
        onPressOut?.(e);
      }}
      {...rest}
    >
      <Animated.View style={[style, { transform: [{ scale: scaleAnim }] }]}>
        {children}
      </Animated.View>
    </Pressable>
  );
};
