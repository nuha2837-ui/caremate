import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { CaretLeft } from 'phosphor-react-native';
import { ScanViewfinder } from '../components/ScanViewfinder';
import { DosageCard, DosageData } from '../components/DosageCard';
import { colors, typography, spacing, dimensions } from '../theme/tokens';

export const ScannerScreen = () => {
  const [permission, requestPermission] = useCameraPermissions();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isAccepted, setIsAccepted] = useState(false);
  const [isPoorQuality, setIsPoorQuality] = useState(false);
  const [extractedData, setExtractedData] = useState<DosageData | null>(null);
  const [isCameraReady, setIsCameraReady] = useState(false);
  
  const cameraRef = useRef<CameraView>(null);

  useEffect(() => {
    if (permission && !permission.granted && permission.canAskAgain) {
      requestPermission();
    }
  }, [permission]);

  const handleCapture = async () => {
    if (!cameraRef.current || !isCameraReady) {
      console.error('Camera ref is not ready');
      return;
    }
    
    setIsProcessing(true);
    setIsPoorQuality(false);

    let photo;
    try {
      photo = await cameraRef.current.takePictureAsync({ quality: 0.8, base64: false });
      if (!photo || !photo.uri) {
        throw new Error('Failed to capture image');
      }
    } catch (error) {
      console.error('Console Error: Image could not be captured', error);
      setIsProcessing(false);
      setIsPoorQuality(true);
      return;
    }

    try {
      setIsAccepted(true);

      // Setup the form data for FastAPI endpoint
      const formData = new FormData();
      formData.append('file', {
        uri: photo.uri,
        name: 'prescription.jpg',
        type: 'image/jpeg',
      } as any);

      // Call FastAPI endpoint
      // NOTE: Use your machine's IP address instead of localhost if running on physical device
      const response = await fetch('http://172.20.10.8:8000/api/scan-prescription', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error('Failed to process image');
      }

      const result = await response.json();
      
      if (result.status === 'success') {
        setExtractedData(result.data);
      } else {
        throw new Error('Unsuccessful extraction');
      }

    } catch (error) {
      console.error(error);
      setIsPoorQuality(true);
      setIsAccepted(false);
      Alert.alert('Scan Failed', 'We couldn\'t read this image. Please try again with better lighting.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRetake = () => {
    setExtractedData(null);
    setIsAccepted(false);
    setIsPoorQuality(false);
  };

  if (!permission) {
    return <View style={styles.container} />;
  }
  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>We need your permission to show the camera</Text>
        <TouchableOpacity style={styles.retakeButton} onPress={requestPermission}>
            <Text style={styles.retakeButtonText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Navigation Bar */}
      <View style={styles.navBar}>
        <TouchableOpacity style={styles.backButton}>
          <CaretLeft size={24} color={colors.brand.primaryMedical} />
        </TouchableOpacity>
        <Text style={styles.navTitle}>Scan Prescription</Text>
      </View>

      {/* Main Content Area */}
      <View style={styles.content}>
        {isProcessing && !extractedData ? (
          <View style={styles.processingContainer}>
            <ActivityIndicator size="large" color={colors.brand.primaryMedical} />
            <Text style={styles.processingText}>Reading prescription...</Text>
          </View>
        ) : extractedData ? (
          <View style={styles.resultContainer}>
            <DosageCard 
              data={extractedData} 
              isVerified={true} // In reality, this comes from RAG validation
              onAddToSchedule={() => Alert.alert('Added', 'Medication added to schedule.')} 
            />
            <TouchableOpacity style={styles.retakeButton} onPress={handleRetake}>
              <Text style={styles.retakeButtonText}>Scan Another</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.cameraWrapper}>
            <ScanViewfinder 
              isProcessing={isProcessing}
              isAccepted={isAccepted}
              isPoorQuality={isPoorQuality}
              onCapture={handleCapture}
              cameraRef={cameraRef}
              onCameraReady={() => setIsCameraReady(true)}
            />
            <View style={styles.captureContainer}>
              <TouchableOpacity 
                style={styles.captureButton} 
                onPress={handleCapture}
                disabled={isProcessing}
                accessible={true}
                accessibilityRole="button"
                accessibilityLabel="Capture Prescription"
              >
                <Text style={styles.captureButtonText}>Capture</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgrounds.base,
  },
  navBar: {
    height: dimensions.touchTargetMin + 20, // accounts for safe area theoretically
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: spacing[4],
    paddingBottom: spacing[3],
    backgroundColor: colors.backgrounds.base,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.default,
  },
  backButton: {
    padding: spacing[2],
    marginLeft: -spacing[2],
  },
  navTitle: {
    fontFamily: typography.family.primary,
    fontSize: typography?.scale?.xl ?? 28,
    fontWeight: typography.weight.semibold,
    color: colors.brand.primaryMedical,
    marginLeft: spacing[2],
    marginBottom: spacing[1],
  },
  content: {
    flex: 1,
  },
  cameraWrapper: {
    flex: 1,
    position: 'relative',
  },
  captureContainer: {
    position: 'absolute',
    bottom: spacing[6],
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingHorizontal: spacing[12],
  },
  captureButton: {
    backgroundColor: colors.brand.primaryMedical,
    width: '100%',
    height: dimensions.touchTargetMin,
    borderRadius: dimensions.radiusMd,
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureButtonText: {
    color: colors.text.onMedical,
    fontSize: typography?.scale?.bodyLg ?? 18,
    fontFamily: typography.family.primary,
    fontWeight: typography.weight.medium,
  },
  processingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  processingText: {
    marginTop: spacing[4],
    fontSize: typography?.scale?.bodyMd ?? 16,
    color: colors.text.primary,
    fontFamily: typography.family.primary,
  },
  resultContainer: {
    flex: 1,
    padding: spacing[4],
    paddingTop: spacing[8],
  },
  retakeButton: {
    marginTop: spacing[4],
    height: dimensions.touchTargetMin,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border.default,
    borderRadius: dimensions.radiusMd,
  },
  retakeButtonText: {
    color: colors.text.primary,
    fontSize: typography?.scale?.bodyMd ?? 16,
    fontFamily: typography.family.primary,
  },
  errorText: {
    color: colors.brand.critical,
    textAlign: 'center',
    marginTop: spacing[12],
  }
});
