import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme/theme';

const TextField = ({
  label,
  placeholder,
  value,
  onChangeText,
  secureText = false,
  errorMessage,
  disabled = false,
  multiline = false,
  lineCount = 1,
  containerStyle,
  ...rest
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [showText, setShowText] = useState(false);
  const animationValue = new Animated.Value(value ? 1 : 0);

  const handleFocus = () => {
    setIsFocused(true);
    Animated.timing(animationValue, {
      toValue: 1,
      duration: theme.animations.timing.quick,
      useNativeDriver: false,
    }).start();
  };

  const handleBlur = () => {
    setIsFocused(false);
    if (!value) {
      Animated.timing(animationValue, {
        toValue: 0,
        duration: theme.animations.timing.quick,
        useNativeDriver: false,
      }).start();
    }
  };

  const animatedLabelStyle = {
    transform: [
      {
        translateY: animationValue.interpolate({
          inputRange: [0, 1],
          outputRange: [0, -22],
        }),
      },
      {
        scale: animationValue.interpolate({
          inputRange: [0, 1],
          outputRange: [1, 0.9],
        }),
      },
    ],
    color: animationValue.interpolate({
      inputRange: [0, 1],
      outputRange: [theme.colors.text.secondary, theme.colors.primary],
    }),
  };

  const getBorderStyle = () => {
    if (errorMessage) return theme.colors.error;
    if (isFocused) return theme.colors.primary;
    return theme.colors.border;
  };

  return (
    <View style={[styles.wrapper, containerStyle]}>
      <Animated.Text style={[styles.fieldLabel, animatedLabelStyle]}>
        {label}
      </Animated.Text>
      
      <View style={[
        styles.inputWrapper,
        { borderColor: getBorderStyle() },
        isFocused && styles.inputWrapperFocused,
        errorMessage && styles.inputWrapperError,
        disabled && styles.inputWrapperDisabled
      ]}>
        <TextInput
          style={[
            styles.textInput,
            multiline && styles.multilineInput,
            disabled && styles.inputDisabled
          ]}
          placeholder={isFocused ? placeholder : ''}
          placeholderTextColor={theme.colors.text.tertiary}
          value={value}
          onChangeText={onChangeText}
          onFocus={handleFocus}
          onBlur={handleBlur}
          secureTextEntry={secureText && !showText}
          editable={!disabled}
          multiline={multiline}
          numberOfLines={lineCount}
          {...rest}
        />
        
        {secureText && (
          <View style={styles.visibilityToggle}>
            <Animated.View
              style={[
                styles.toggleIcon,
                { opacity: showText ? 1 : 0.6 }
              ]}
            >
              <Ionicons
                name={showText ? "eye-off" : "eye"}
                size={20}
                color={theme.colors.text.secondary}
                onPress={() => setShowText(!showText)}
              />
            </Animated.View>
          </View>
        )}
        
        {errorMessage && (
          <View style={styles.errorIndicator}>
            <Ionicons name="alert-circle" size={18} color={theme.colors.error} />
          </View>
        )}
      </View>
      
      {errorMessage && (
        <Animated.Text style={styles.errorMessage}>
          {errorMessage}
        </Animated.Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: theme.spacing.base,
  },
  
  fieldLabel: {
    ...theme.typography.paragraphSmall,
    fontWeight: '600',
    marginBottom: theme.spacing.tiny,
    position: 'absolute',
    top: 18,
    left: theme.spacing.base,
    zIndex: 1,
    backgroundColor: theme.colors.surface,
    paddingHorizontal: theme.spacing.tiny,
  },
  
  inputWrapper: {
    borderWidth: 2,
    borderRadius: theme.borderRadius.pronounced,
    backgroundColor: theme.colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
    ...theme.shadows.light,
  },
  
  inputWrapperFocused: {
    ...theme.shadows.medium,
    borderWidth: 2,
  },
  
  inputWrapperError: {
    borderColor: theme.colors.error,
  },
  
  inputWrapperDisabled: {
    backgroundColor: theme.colors.surfaceVariant,
    opacity: 0.6,
  },
  
  textInput: {
    flex: 1,
    paddingVertical: theme.spacing.base,
    paddingHorizontal: theme.spacing.base,
    paddingTop: theme.spacing.large,
    ...theme.typography.paragraph,
    color: theme.colors.text.primary,
  },
  
  multilineInput: {
    minHeight: 110,
    textAlignVertical: 'top',
  },
  
  inputDisabled: {
    color: theme.colors.text.tertiary,
  },
  
  visibilityToggle: {
    paddingHorizontal: theme.spacing.small,
  },
  
  toggleIcon: {
    padding: theme.spacing.tiny,
  },
  
  errorIndicator: {
    paddingHorizontal: theme.spacing.small,
  },
  
  errorMessage: {
    ...theme.typography.footnote,
    color: theme.colors.error,
    marginTop: theme.spacing.tiny,
    marginLeft: theme.spacing.small,
  },
});

export default TextField;