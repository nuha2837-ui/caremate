import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking, Platform } from 'react-native';
import { MapPin, NavigationArrow } from 'phosphor-react-native';
import { colors, typography, dimensions, spacing } from '../theme/tokens';

export interface Facility {
  name: string;
  address: string;
  location?: {
    lat: number;
    lng: number;
  };
}

interface HospitalMapCardProps {
  facility: Facility;
}

export const HospitalMapCard: React.FC<HospitalMapCardProps> = ({ facility }) => {
  const handleDirections = () => {
    // Generates a link to open Google Maps or Apple Maps
    const scheme = Platform.select({ ios: 'maps://0,0?q=', android: 'geo:0,0?q=' });
    const latLng = facility.location ? `${facility.location.lat},${facility.location.lng}` : '';
    const label = encodeURIComponent(facility.name);
    const url = Platform.select({
      ios: `${scheme}${label}@${latLng}`,
      android: `${scheme}${latLng}(${label})`
    });

    if (url) {
      Linking.openURL(url);
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.iconBox}>
          <MapPin size={28} color={colors.text.onCritical} weight="fill" />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.name} numberOfLines={1}>{facility.name}</Text>
          <Text style={styles.address} numberOfLines={2}>{facility.address}</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.button} onPress={handleDirections}>
        <NavigationArrow size={20} color={colors.brand.primaryMedical} weight="fill" />
        <Text style={styles.buttonText}>Get Directions</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.backgrounds.surface,
    borderWidth: 1,
    borderColor: colors.border.default,
    borderRadius: dimensions.radiusMd,
    padding: spacing[4],
    marginBottom: spacing[4],
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing[4],
  },
  iconBox: {
    backgroundColor: colors.brand.critical,
    padding: spacing[2],
    borderRadius: dimensions.radiusSm,
  },
  textContainer: {
    marginLeft: spacing[3],
    flex: 1,
  },
  name: {
    fontFamily: typography.family.primary,
    fontWeight: typography.weight.semibold,
    fontSize: typography?.scale?.bodyLg ?? 18,
    color: colors.text.primary,
  },
  address: {
    fontFamily: typography.family.primary,
    fontSize: typography?.scale?.bodyMd ?? 16,
    color: colors.text.secondary,
    marginTop: spacing[1],
  },
  button: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.brand.primaryMedical,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing[3],
    borderRadius: dimensions.radiusSm,
    gap: spacing[2],
  },
  buttonText: {
    fontFamily: typography.family.primary,
    fontWeight: typography.weight.medium,
    color: colors.brand.primaryMedical,
    fontSize: typography?.scale?.bodyMd ?? 16,
  },
});
