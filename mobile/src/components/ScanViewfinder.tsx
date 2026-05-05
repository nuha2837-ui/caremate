import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { CameraView } from 'expo-camera';
import { colors, typography, dimensions, spacing } from '../theme/tokens';

interface ScanViewfinderProps {
  isProcessing: boolean;
  isAccepted: boolean;
  isPoorQuality: boolean;
  onCapture: () => void;
  cameraRef: React.RefObject<CameraView | null>;
  onCameraReady?: () => void;
}

export const ScanViewfinder: React.FC<ScanViewfinderProps> = ({
  isProcessing,
  isAccepted,
  isPoorQuality,
  onCapture,
  cameraRef,
  onCameraReady,
}) => {
  const opacityAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (!isProcessing && !isAccepted && !isPoorQuality) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(opacityAnim, {
            toValue: 0.6,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(opacityAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      opacityAnim.setValue(1);
    }
  }, [isProcessing, isAccepted, isPoorQuality, opacityAnim]);

  const getBracketColor = () => {
    if (isAccepted) return colors.brand.safe;
    if (isPoorQuality) return colors.brand.warning;
    return colors.brand.primaryMedical;
  };

  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} facing="back" ref={cameraRef} onCameraReady={onCameraReady}>
        <View style={styles.overlay}>
          <Animated.View
            style={[
              styles.bracketZone,
              { opacity: opacityAnim, borderColor: getBracketColor() },
            ]}
          >
            {/* Brackets are simulated via border styling and masking or pure layout. 
                For simplicity in this layout, we just style the box. */}
            <View style={[styles.corner, styles.topLeft, { borderColor: getBracketColor() }]} />
            <View style={[styles.corner, styles.topRight, { borderColor: getBracketColor() }]} />
            <View style={[styles.corner, styles.bottomLeft, { borderColor: getBracketColor() }]} />
            <View style={[styles.corner, styles.bottomRight, { borderColor: getBracketColor() }]} />
          </Animated.View>
        </View>
      </CameraView>

      <View style={styles.instructionContainer}>
        <View style={styles.chip}>
          <Text style={styles.chipText}>
            {isPoorQuality 
              ? "Retake with better lighting, ~20cm from page."
              : "Hold steady. Keep the Rx in the frame."}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    backgroundColor: '#000',
  },
  camera: {
    flex: 1,
    aspectRatio: 3 / 4, // 4:3 view
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.backgrounds.overlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bracketZone: {
    width: '80%',
    height: '60%',
    backgroundColor: 'transparent',
    // We clear out the overlay background inside the bracket zone 
    // In React Native this usually requires a complex mask, but for now we'll just show the brackets.
  },
  corner: {
    position: 'absolute',
    width: 32,
    height: 32,
    borderWidth: 4,
    borderColor: colors.brand.primaryMedical,
    borderRadius: dimensions.radiusSm,
  },
  topLeft: { top: 0, left: 0, borderRightWidth: 0, borderBottomWidth: 0 },
  topRight: { top: 0, right: 0, borderLeftWidth: 0, borderBottomWidth: 0 },
  bottomLeft: { bottom: 0, left: 0, borderRightWidth: 0, borderTopWidth: 0 },
  bottomRight: { bottom: 0, right: 0, borderLeftWidth: 0, borderTopWidth: 0 },
  instructionContainer: {
    position: 'absolute',
    bottom: spacing[12],
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  chip: {
    backgroundColor: colors.backgrounds.chip,
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[2],
    borderRadius: dimensions.radiusLg,
  },
  chipText: {
    fontFamily: typography.family.primary,
    fontSize: typography?.scale?.bodyMd ?? 16,
    color: colors.text.primary,
  },
});
