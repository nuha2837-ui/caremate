// Antigravity Gyan Design Token Architecture
// Version: 2.0.0

export const colors = {
  backgrounds: {
    base: '#FFFFFF',
    surface: '#F4F5F7',
    overlay: 'rgba(0,0,0,0.45)',
    emergency: '#D32F2F',
    chip: 'rgba(255,255,255,0.90)',
  },
  brand: {
    primaryMedical: '#0052CC',
    critical: '#D32F2F',
    warning: '#E65100',
    safe: '#2E7D32',
  },
  text: {
    primary: '#1A1A1A',
    secondary: '#5E6C84',
    onMedical: '#FFFFFF',
    onCritical: '#FFFFFF',
  },
  border: {
    default: '#DFE1E6',
    verified: '#2E7D32',
    flagged: '#D32F2F',
  }
};

export const typography = {
  family: {
    primary: 'IBM Plex Sans',
    mono: 'IBM Plex Sans Mono',
  },
  scale: {
    display: 32,
    xl: 28,
    lg: 24,
    md: 20,
    bodyLg: 18,
    bodyMd: 16,
    label: 14,
    caption: 13,
    disclaimer: 12,
  },
  weight: {
    bold: '700' as const,
    semibold: '600' as const,
    medium: '500' as const,
    regular: '400' as const,
  }
};

export const spacing = {
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  12: 48,
};

export const dimensions = {
  touchTargetMin: 48,
  touchTargetElderly: 56,
  touchTargetGap: 8,
  radiusSm: 4,
  radiusMd: 8,
  radiusLg: 12,
  borderWidthStandard: 1,
  borderWidthVerified: 4,
};

// Function to scale tokens for elderly mode (1.2x scale)
export const getElderlyTheme = () => {
  return {
    ...typography,
    scale: {
      display: 38,
      xl: 34,
      lg: 29,
      md: 24,
      bodyLg: 22,
      bodyMd: 19,
      label: 17,
      caption: 16,
      disclaimer: 14,
    },
    spacing: {
      1: 5,
      2: 10,
      3: 14,
      4: 19,
      5: 24,
      6: 29,
      8: 38,
      12: 58,
    },
    dimensions: {
      ...dimensions,
      touchTargetMin: 56, // Override min touch target
    }
  };
};
