import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Linking } from 'react-native';
import { Phone } from 'phosphor-react-native';
import { colors, typography, dimensions, spacing } from '../theme/tokens';
import { useUserStore } from '../store/userStore';

interface EmergencyHeaderProps {
  isVisible: boolean;
  onDismiss?: () => void;
}

export const EmergencyHeader: React.FC<EmergencyHeaderProps> = ({ isVisible, onDismiss }) => {
  const slideAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const { isElderlyMode } = useUserStore();
  const [canDismiss, setCanDismiss] = useState(false);

  useEffect(() => {
    if (isVisible) {
      // Slide down
      Animated.timing(slideAnim, {
        toValue: 250, // Header height
        duration: 180,
        useNativeDriver: false,
      }).start();

      // Background Pulse
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 0.8,
            duration: 1500,
            useNativeDriver: false,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1500,
            useNativeDriver: false,
          }),
        ])
      ).start();

      // Enable dismiss after 30 seconds
      const timer = setTimeout(() => {
        setCanDismiss(true);
      }, 30000);
      return () => clearTimeout(timer);
    } else {
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 180,
        useNativeDriver: false,
      }).start();
      pulseAnim.setValue(1);
      setCanDismiss(false);
    }
  }, [isVisible]);

  const handleCall = () => {
    // Attempt to open the dialer to the local emergency number
    Linking.openURL('tel:108');
  };

  if (!isVisible && (slideAnim as any)._value === 0) return null;

  return (
    <Animated.View
      style={[
        styles.container,
        {
          height: slideAnim,
          backgroundColor: pulseAnim.interpolate({
            inputRange: [0.8, 1],
            outputRange: ['rgba(211,47,47,0.8)', 'rgba(211,47,47,1)'], // --color-bg-emergency
          }),
        },
      ]}
      accessible={true}
      accessibilityRole="alert"
      accessibilityLiveRegion="assertive"
    >
      <View style={styles.content}>
        <Text style={styles.headline}>▲ EMERGENCY — CALL 108 NOW</Text>
        <Text style={styles.body}>
          What you're describing requires immediate emergency assistance.
        </Text>

        <View style={styles.buttonRow}>
          <TouchableOpacity 
            style={[styles.ctaButton, isElderlyMode && styles.ctaButtonElderly]} 
            onPress={handleCall}
          >
            <Phone size={24} color={colors.brand.critical} weight="fill" />
            <Text style={styles.ctaText}>Call 108</Text>
          </TouchableOpacity>
        </View>

        {canDismiss && (
          <TouchableOpacity onPress={onDismiss} style={styles.dismissButton}>
            <Text style={styles.dismissText}>· · ·  I am safe  · · ·</Text>
          </TouchableOpacity>
        )}
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 9999, // --z-emergency
    overflow: 'hidden',
    elevation: 10,
  },
  content: {
    flex: 1,
    paddingTop: spacing[12], // Safe area top
    paddingHorizontal: spacing[4],
    alignItems: 'center',
    justifyContent: 'center',
  },
  headline: {
    fontFamily: typography.family.primary,
    fontSize: typography?.scale?.display ?? 32,
    fontWeight: typography.weight.bold,
    color: colors.text.onCritical,
    textAlign: 'center',
    marginBottom: spacing[2],
  },
  body: {
    fontFamily: typography.family.primary,
    fontSize: typography?.scale?.bodyLg ?? 18,
    color: colors.text.onCritical,
    textAlign: 'center',
    marginBottom: spacing[6],
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
  },
  ctaButton: {
    backgroundColor: colors.backgrounds.base,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing[6],
    height: dimensions.touchTargetElderly, // Always 56px per spec
    borderRadius: dimensions.radiusMd,
    gap: spacing[2],
  },
  ctaButtonElderly: {
    // If elderly mode adds scaling, but the spec says Emergency is always 56px
  },
  ctaText: {
    color: colors.brand.critical,
    fontFamily: typography.family.primary,
    fontSize: typography?.scale?.md ?? 20,
    fontWeight: typography.weight.semibold,
  },
  dismissButton: {
    marginTop: spacing[4],
    padding: spacing[2],
  },
  dismissText: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontFamily: typography.family.primary,
    fontSize: typography?.scale?.caption ?? 13,
  },
});
