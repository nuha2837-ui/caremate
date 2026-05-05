import React from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Switch, KeyboardAvoidingView, Platform } from 'react-native';
import { useUserStore } from '../store/userStore';
import { colors, typography, dimensions, spacing, getElderlyTheme } from '../theme/tokens';

export const OnboardingScreen = () => {
  const { 
    userName, 
    setUserName, 
    emergencyContact, 
    setEmergencyContact, 
    isElderlyMode, 
    setIsElderlyMode, 
    completeOnboarding 
  } = useUserStore();

  const theme = isElderlyMode ? getElderlyTheme() : require('../theme/tokens');
  const textSize = isElderlyMode ? theme?.scale?.bodyLg ?? 18 : theme?.scale?.bodyMd ?? 16;
  const titleSize = isElderlyMode ? theme?.scale?.display ?? 32 : theme?.scale?.xl ?? 28;

  const handleComplete = () => {
    if (userName.trim() && emergencyContact.trim()) {
      completeOnboarding();
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { fontSize: titleSize }]}>Welcome to CareMate AI</Text>
        <Text style={[styles.subtitle, { fontSize: textSize }]}>Let's get your safety net set up.</Text>
      </View>

      <View style={styles.form}>
        <View style={styles.inputGroup}>
          <Text style={[styles.label, { fontSize: isElderlyMode ? theme?.scale?.label ?? 14 : typography?.scale?.label ?? 14 }]}>Your Name</Text>
          <TextInput
            style={[styles.input, { fontSize: textSize }]}
            value={userName}
            onChangeText={setUserName}
            placeholder="e.g. John Doe"
            placeholderTextColor={colors.text.secondary}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, { fontSize: isElderlyMode ? theme?.scale?.label ?? 14 : typography?.scale?.label ?? 14 }]}>Emergency Contact Number</Text>
          <TextInput
            style={[styles.input, { fontSize: textSize }]}
            value={emergencyContact}
            onChangeText={setEmergencyContact}
            placeholder="+1 234 567 8900"
            keyboardType="phone-pad"
            placeholderTextColor={colors.text.secondary}
          />
        </View>

        <View style={styles.switchGroup}>
          <View style={styles.switchTextContainer}>
            <Text style={[styles.switchLabel, { fontSize: textSize }]}>Accessibility Mode</Text>
            <Text style={[styles.switchSub, { fontSize: theme?.scale?.caption ?? 13 }]}>Increases text size and button areas</Text>
          </View>
          <Switch
            value={isElderlyMode}
            onValueChange={setIsElderlyMode}
            trackColor={{ false: colors.border.default, true: colors.brand.primaryMedical }}
            thumbColor={colors.backgrounds.base}
          />
        </View>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={[
            styles.ctaButton, 
            { height: isElderlyMode ? dimensions.touchTargetElderly : dimensions.touchTargetMin },
            (!userName || !emergencyContact) && styles.ctaDisabled
          ]} 
          onPress={handleComplete}
          disabled={!userName || !emergencyContact}
        >
          <Text style={[styles.ctaText, { fontSize: textSize }]}>Finish Setup</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgrounds.base,
    padding: spacing[6],
  },
  header: {
    marginTop: spacing[12],
    marginBottom: spacing[8],
  },
  title: {
    fontFamily: typography.family.primary,
    fontWeight: typography.weight.bold,
    color: colors.brand.primaryMedical,
    marginBottom: spacing[2],
  },
  subtitle: {
    fontFamily: typography.family.primary,
    color: colors.text.secondary,
  },
  form: {
    flex: 1,
  },
  inputGroup: {
    marginBottom: spacing[6],
  },
  label: {
    fontFamily: typography.family.primary,
    fontWeight: typography.weight.medium,
    color: colors.text.secondary,
    marginBottom: spacing[2],
  },
  input: {
    backgroundColor: colors.backgrounds.surface,
    borderWidth: dimensions.borderWidthStandard,
    borderColor: colors.border.default,
    borderRadius: dimensions.radiusMd,
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[3],
    color: colors.text.primary,
    fontFamily: typography.family.primary,
  },
  switchGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing[4],
    borderTopWidth: dimensions.borderWidthStandard,
    borderBottomWidth: dimensions.borderWidthStandard,
    borderColor: colors.border.default,
    marginTop: spacing[4],
  },
  switchTextContainer: {
    flex: 1,
  },
  switchLabel: {
    fontFamily: typography.family.primary,
    fontWeight: typography.weight.medium,
    color: colors.text.primary,
    marginBottom: spacing[1],
  },
  switchSub: {
    fontFamily: typography.family.primary,
    color: colors.text.secondary,
  },
  footer: {
    marginBottom: spacing[8],
  },
  ctaButton: {
    backgroundColor: colors.brand.primaryMedical,
    borderRadius: dimensions.radiusMd,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ctaDisabled: {
    backgroundColor: colors.border.default,
  },
  ctaText: {
    fontFamily: typography.family.primary,
    fontWeight: typography.weight.semibold,
    color: colors.text.onMedical,
  },
});
