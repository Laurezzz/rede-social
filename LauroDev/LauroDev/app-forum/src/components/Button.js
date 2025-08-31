import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '../theme/theme';

const CustomButton = ({
  label,
  onPress,
  type = 'filled',
  dimension = 'medium',
  disabled = false,
  loading = false,
  containerStyle,
  labelStyle,
  ...props
}) => {
  const getContainerStyle = () => {
    const baseStyle = [styles.container, styles[dimension]];
    
    if (type === 'filled') {
      baseStyle.push(styles.filled);
    } else if (type === 'outlined') {
      baseStyle.push(styles.outlined);
    } else if (type === 'text') {
      baseStyle.push(styles.text);
    } else if (type === 'alert') {
      baseStyle.push(styles.alert);
    }
    
    if (disabled) {
      baseStyle.push(styles.inactive);
    }
    
    return baseStyle;
  };

  const getLabelStyle = () => {
    const baseLabelStyle = [styles.label, styles[`${dimension}Label`]];
    
    if (type === 'outlined') {
      baseLabelStyle.push(styles.outlinedLabel);
    } else if (type === 'text') {
      baseLabelStyle.push(styles.textLabel);
    }
    
    if (disabled) {
      baseLabelStyle.push(styles.inactiveLabel);
    }
    
    return baseLabelStyle;
  };

  const renderContent = () => {
    if (loading) {
      return (
        <ActivityIndicator 
          size="small" 
          color={type === 'outlined' ? theme.colors.primary : theme.colors.text.inverse} 
        />
      );
    }
    
    return (
      <Text style={[getLabelStyle(), labelStyle]}>
        {label}
      </Text>
    );
  };

  return (
    <TouchableOpacity
      style={[getContainerStyle(), containerStyle]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.85}
      {...props}
    >
      {type === 'filled' && !disabled ? (
        <LinearGradient
          colors={theme.colors.gradients.primary}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.gradientBackground}
        >
          {renderContent()}
        </LinearGradient>
      ) : (
        renderContent()
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: theme.borderRadius.pronounced,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    overflow: 'hidden',
  },
  
  gradientBackground: {
    flex: 1,
    width: '100%',
    borderRadius: theme.borderRadius.pronounced,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  filled: {
    backgroundColor: theme.colors.primary,
  },
  
  outlined: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: theme.colors.primary,
  },
  
  text: {
    backgroundColor: 'transparent',
  },
  
  alert: {
    backgroundColor: theme.colors.error,
  },
  
  small: {
    paddingVertical: theme.spacing.tiny,
    paddingHorizontal: theme.spacing.base,
    minHeight: 38,
  },
  
  medium: {
    paddingVertical: theme.spacing.small,
    paddingHorizontal: theme.spacing.large,
    minHeight: 50,
  },
  
  large: {
    paddingVertical: theme.spacing.base,
    paddingHorizontal: theme.spacing.xlarge,
    minHeight: 58,
  },
  
  inactive: {
    backgroundColor: theme.colors.text.tertiary,
    borderColor: theme.colors.text.tertiary,
    opacity: 0.7,
  },
  
  label: {
    ...theme.typography.buttonLabel,
    color: theme.colors.text.inverse,
    textAlign: 'center',
  },
  
  outlinedLabel: {
    color: theme.colors.primary,
  },
  
  textLabel: {
    color: theme.colors.primary,
  },
  
  inactiveLabel: {
    color: theme.colors.text.tertiary,
  },
  
  smallLabel: {
    ...theme.typography.buttonLabelSmall,
  },
  
  mediumLabel: {
    ...theme.typography.buttonLabel,
  },
  
  largeLabel: {
    ...theme.typography.heading6,
  },
});

export default CustomButton;