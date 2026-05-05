import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Vibration } from 'react-native';
import { useUserStore } from '../store/userStore';
import { colors, typography, dimensions, spacing, getElderlyTheme } from '../theme/tokens';
import { Microphone, Camera, WarningOctagon, User } from 'phosphor-react-native';
import { EmergencyHeader } from '../components/EmergencyHeader';

interface HomeScreenProps {
  onNavigate: (screenName: string) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate }) => {
  const { userName, isElderlyMode } = useUserStore();
  const [isEmergencyTriggered, setIsEmergencyTriggered] = useState(false);

  const theme = isElderlyMode ? getElderlyTheme() : require('../theme/tokens');
  const greetingSize = isElderlyMode ? theme?.scale?.xl ?? 28 : theme?.scale?.xl ?? 28;
  const cardTitleSize = isElderlyMode ? theme?.scale?.lg ?? 24 : theme?.scale?.md ?? 20;
  const cardDescSize = isElderlyMode ? theme?.scale?.bodyLg ?? 18 : theme?.scale?.bodyMd ?? 16;

  const handleEmergencyLongPress = () => {
    Vibration.vibrate(500); // Haptic feedback for emergency
    setIsEmergencyTriggered(true);
  };

  return (
    <View style={styles.container}>
      <EmergencyHeader 
        isVisible={isEmergencyTriggered} 
        onDismiss={() => setIsEmergencyTriggered(false)} 
      />

      <View style={styles.appBar}>
        <Text style={styles.appBarText}>CareMate AI</Text>
        <User size={24} color={colors.brand.primaryMedical} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={[styles.greeting, { fontSize: greetingSize }]}>
          Good evening, {userName}.{'\n'}How are you feeling?
        </Text>

        <View style={styles.cardsContainer}>
          {/* Action Card: Triage */}
          <TouchableOpacity 
            style={styles.card} 
            onPress={() => onNavigate('Triage')}
            activeOpacity={0.7}
          >
            <View style={[styles.iconBox, { backgroundColor: colors.brand.primaryMedical }]}>
              <Microphone size={32} color={colors.text.onMedical} weight="fill" />
            </View>
            <View style={styles.cardText}>
              <Text style={[styles.cardTitle, { fontSize: cardTitleSize, color: colors.brand.primaryMedical }]}>
                Start Triage
              </Text>
              <Text style={[styles.cardDesc, { fontSize: cardDescSize }]}>
                Speak to your AI health companion about your symptoms.
              </Text>
            </View>
          </TouchableOpacity>

          {/* Action Card: Scan Medicine */}
          <TouchableOpacity 
            style={styles.card} 
            onPress={() => onNavigate('Scanner')}
            activeOpacity={0.7}
          >
            <View style={[styles.iconBox, { backgroundColor: colors.brand.safe }]}>
              <Camera size={32} color={colors.text.onMedical} weight="fill" />
            </View>
            <View style={styles.cardText}>
              <Text style={[styles.cardTitle, { fontSize: cardTitleSize, color: colors.brand.safe }]}>
                Scan Medicine
              </Text>
              <Text style={[styles.cardDesc, { fontSize: cardDescSize }]}>
                Read prescription labels and verify dosages securely.
              </Text>
            </View>
          </TouchableOpacity>

          {/* Action Card: Emergency */}
          <TouchableOpacity 
            style={[styles.card, styles.emergencyCard]} 
            onLongPress={handleEmergencyLongPress}
            delayLongPress={800}
            activeOpacity={0.9}
          >
            <View style={[styles.iconBox, { backgroundColor: colors.brand.critical }]}>
              <WarningOctagon size={32} color={colors.text.onMedical} weight="fill" />
            </View>
            <View style={styles.cardText}>
              <Text style={[styles.cardTitle, { fontSize: cardTitleSize, color: colors.brand.critical }]}>
                Emergency Help
              </Text>
              <Text style={[styles.cardDesc, { fontSize: cardDescSize, color: colors.brand.critical }]}>
                Long-press to alert your contact and call for help.
              </Text>
            </View>
          </TouchableOpacity>
        </View>
        
        <View style={styles.disclaimerContainer}>
          <Text style={[styles.disclaimer, { fontSize: theme?.scale?.disclaimer ?? 12 }]}>
            ⚠️ CareMate AI is not a licensed medical provider. This does not constitute medical advice.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgrounds.base,
  },
  appBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: spacing[12],
    paddingHorizontal: spacing[6],
    paddingBottom: spacing[4],
    borderBottomWidth: 1,
    borderBottomColor: colors.border.default,
  },
  appBarText: {
    fontFamily: typography.family.primary,
    fontSize: typography?.scale?.lg ?? 24,
    fontWeight: typography.weight.bold,
    color: colors.brand.primaryMedical,
  },
  scrollContent: {
    padding: spacing[6],
  },
  greeting: {
    fontFamily: typography.family.primary,
    fontWeight: typography.weight.semibold,
    color: colors.text.primary,
    marginBottom: spacing[8],
    lineHeight: 36,
  },
  cardsContainer: {
    gap: spacing[4],
  },
  card: {
    flexDirection: 'row',
    backgroundColor: colors.backgrounds.surface,
    borderRadius: dimensions.radiusLg,
    padding: spacing[4],
    borderWidth: 1,
    borderColor: colors.border.default,
    alignItems: 'center',
  },
  emergencyCard: {
    borderWidth: 2,
    borderColor: 'rgba(211,47,47,0.3)', // subtle red tint
  },
  iconBox: {
    width: 64,
    height: 64,
    borderRadius: dimensions.radiusMd,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing[4],
  },
  cardText: {
    flex: 1,
  },
  cardTitle: {
    fontFamily: typography.family.primary,
    fontWeight: typography.weight.bold,
    marginBottom: spacing[1],
  },
  cardDesc: {
    fontFamily: typography.family.primary,
    color: colors.text.secondary,
  },
  disclaimerContainer: {
    marginTop: spacing[8],
    padding: spacing[4],
    backgroundColor: colors.backgrounds.surface,
    borderRadius: dimensions.radiusMd,
  },
  disclaimer: {
    fontFamily: typography.family.primary,
    color: colors.text.secondary,
    textAlign: 'center',
  },
});
