import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { WarningOctagon } from 'phosphor-react-native';
import { colors, typography, dimensions, spacing } from '../theme/tokens';

export interface DosageData {
  drug_name: string | null;
  dosage: string | null;
  frequency: string | null;
}

interface DosageCardProps {
  data: DosageData;
  isVerified?: boolean;
  onAddToSchedule: () => void;
}

export const DosageCard: React.FC<DosageCardProps> = ({
  data,
  isVerified = true,
  onAddToSchedule,
}) => {
  return (
    <View
      style={[
        styles.card,
        {
          borderLeftColor: isVerified
            ? colors.border.verified
            : colors.border.flagged,
        },
      ]}
      accessible={true}
      accessibilityRole="summary"
      accessibilityLabel={`${data.drug_name || 'Unknown drug'}, ${data.dosage || 'Unknown dosage'}. Take ${data.frequency || 'Unknown frequency'}.`}
    >
      {!isVerified && (
        <View style={styles.unverifiedChip}>
          <Text style={styles.unverifiedText}>
            [UNVERIFIED — VERIFY WITH PHARMACIST]
          </Text>
        </View>
      )}

      <View style={styles.header}>
        <Text style={styles.drugName}>{data.drug_name || 'Illegible Name'}</Text>
        <Text style={styles.dosageValue}>{data.dosage || 'Illegible Dosage'}</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.row}>
        <Text style={styles.label}>Frequency</Text>
        <Text style={styles.valueMono}>{data.frequency || 'Illegible'}</Text>
      </View>

      {!isVerified && (
        <View style={styles.warningRow}>
          <WarningOctagon size={24} color={colors.brand.warning} weight="fill" />
          <Text style={styles.warningText}>Please verify this dosage with a professional.</Text>
        </View>
      )}

      <TouchableOpacity
        style={styles.addButton}
        onPress={onAddToSchedule}
        accessible={true}
        accessibilityRole="button"
      >
        <Text style={styles.addButtonText}>+ Add to Schedule</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.backgrounds.surface,
    borderWidth: dimensions.borderWidthStandard,
    borderColor: colors.border.default,
    borderLeftWidth: dimensions.borderWidthVerified,
    borderRadius: dimensions.radiusLg,
    padding: spacing[5],
    marginBottom: spacing[4],
  },
  unverifiedChip: {
    backgroundColor: colors.brand.critical,
    alignSelf: 'flex-start',
    paddingHorizontal: spacing[2],
    paddingVertical: spacing[1],
    borderRadius: dimensions.radiusSm,
    marginBottom: spacing[3],
  },
  unverifiedText: {
    color: colors.text.onCritical,
    fontSize: typography?.scale?.caption ?? 13,
    fontFamily: typography.family.primary,
  },
  header: {
    marginBottom: spacing[3],
  },
  drugName: {
    fontSize: typography?.scale?.md ?? 20,
    fontFamily: typography.family.primary,
    fontWeight: typography.weight.semibold,
    color: colors.text.primary,
  },
  dosageValue: {
    fontSize: typography?.scale?.lg ?? 24,
    fontFamily: typography.family.mono,
    fontWeight: typography.weight.semibold,
    color: colors.brand.primaryMedical,
    marginTop: spacing[1],
  },
  divider: {
    height: 1,
    backgroundColor: colors.border.default,
    marginVertical: spacing[3],
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing[2],
  },
  label: {
    fontSize: typography?.scale?.label ?? 14,
    fontFamily: typography.family.primary,
    color: colors.text.secondary,
  },
  valueMono: {
    fontSize: typography?.scale?.bodyMd ?? 16,
    fontFamily: typography.family.mono,
    color: colors.text.primary,
  },
  warningRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing[4],
    marginBottom: spacing[4],
  },
  warningText: {
    fontSize: typography?.scale?.label ?? 14,
    fontFamily: typography.family.primary,
    color: colors.brand.warning,
    marginLeft: spacing[2],
  },
  addButton: {
    marginTop: spacing[4],
    borderWidth: 1,
    borderColor: colors.brand.primaryMedical,
    height: dimensions.touchTargetMin,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: dimensions.radiusSm,
  },
  addButtonText: {
    color: colors.brand.primaryMedical,
    fontSize: typography?.scale?.bodyMd ?? 16,
    fontFamily: typography.family.primary,
    fontWeight: typography.weight.medium,
  },
});
