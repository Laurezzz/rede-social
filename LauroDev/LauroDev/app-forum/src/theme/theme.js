import { Dimensions } from 'react-native';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

export const theme = {
  colors: {
    primary: '#5B21B6', // Roxo mais escuro
    primaryLight: '#7C3AED',
    primaryDark: '#4C1D95',
    
    secondary: '#0D9488', // Verde-azulado
    secondaryLight: '#14B8A6',
    secondaryDark: '#0F766E',
    
    accent: '#EA580C', // Laranja queimado
    accentLight: '#F97316',
    accentDark: '#C2410C',
    
    background: '#F9FAFB',
    surface: '#FFFFFF',
    surfaceVariant: '#F3F4F6',
    
    text: {
      primary: '#1F2937',
      secondary: '#6B7280',
      tertiary: '#9CA3AF',
      inverse: '#FFFFFF',
    },
    
    success: '#059669',
    warning: '#D97706',
    error: '#DC2626',
    info: '#2563EB',
    
    border: '#E5E7EB',
    borderLight: '#F3F4F6',
    
    gradients: {
      primary: ['#5B21B6', '#7C3AED'],
      secondary: ['#0D9488', '#14B8A6'],
      accent: ['#EA580C', '#F97316'],
      surface: ['#FFFFFF', '#F9FAFB'],
    },
  },
  
  spacing: {
    micro: 2,
    tiny: 4,
    small: 8,
    base: 16,
    large: 24,
    xlarge: 32,
    xxlarge: 48,
    massive: 64,
  },
  
  borderRadius: {
    subtle: 4,
    gentle: 8,
    moderate: 12,
    pronounced: 16,
    strong: 20,
    circular: 50,
    pill: 9999,
  },
  
  typography: {
    display: {
      fontSize: 36,
      fontWeight: '800',
      lineHeight: 44,
      letterSpacing: -0.8,
    },
    heading1: {
      fontSize: 30,
      fontWeight: '700',
      lineHeight: 38,
      letterSpacing: -0.6,
    },
    heading2: {
      fontSize: 26,
      fontWeight: '700',
      lineHeight: 34,
      letterSpacing: -0.4,
    },
    heading3: {
      fontSize: 22,
      fontWeight: '600',
      lineHeight: 30,
      letterSpacing: -0.3,
    },
    heading4: {
      fontSize: 20,
      fontWeight: '600',
      lineHeight: 28,
      letterSpacing: -0.2,
    },
    heading5: {
      fontSize: 18,
      fontWeight: '600',
      lineHeight: 26,
    },
    heading6: {
      fontSize: 16,
      fontWeight: '600',
      lineHeight: 24,
    },
    paragraph: {
      fontSize: 16,
      fontWeight: '400',
      lineHeight: 24,
    },
    paragraphSmall: {
      fontSize: 14,
      fontWeight: '400',
      lineHeight: 20,
    },
    footnote: {
      fontSize: 12,
      fontWeight: '400',
      lineHeight: 16,
    },
    buttonLabel: {
      fontSize: 16,
      fontWeight: '600',
      lineHeight: 20,
      letterSpacing: 0.4,
    },
    buttonLabelSmall: {
      fontSize: 14,
      fontWeight: '600',
      lineHeight: 18,
      letterSpacing: 0.3,
    },
  },
  
  shadows: {
    light: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.08,
      shadowRadius: 3,
      elevation: 2,
    },
    medium: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.12,
      shadowRadius: 10,
      elevation: 4,
    },
    heavy: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.18,
      shadowRadius: 18,
      elevation: 8,
    },
    intense: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 16 },
      shadowOpacity: 0.24,
      shadowRadius: 26,
      elevation: 12,
    },
  },
  
  animations: {
    timing: {
      quick: 200,
      standard: 350,
      relaxed: 500,
    },
    curve: {
      smooth: 'ease',
      enter: 'ease-in',
      exit: 'ease-out',
      standard: 'ease-in-out',
    },
  },
  
  breakpoints: {
    phone: 480,
    tablet: 768,
    desktop: 1024,
  },
  
  dimensions: {
    screenWidth,
    screenHeight,
  },
};

export default theme;