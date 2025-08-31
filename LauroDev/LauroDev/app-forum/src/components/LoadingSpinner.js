import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme/theme';

const LoadingIndicator = ({ message = 'Processando...', size = 'medium' }) => {
  const rotation = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const rotateAnimation = Animated.loop(
      Animated.timing(rotation, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      })
    );

    const scaleAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(scale, {
          toValue: 1.15,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(scale, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
      ])
    );

    rotateAnimation.start();
    scaleAnimation.start();

    return () => {
      rotateAnimation.stop();
      scaleAnimation.stop();
    };
  }, []);

  const spin = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const getIconSize = () => {
    switch (size) {
      case 'small': return 26;
      case 'large': return 52;
      default: return 36;
    }
  };

  const getTextStyle = () => {
    switch (size) {
      case 'small': return styles.messageSmall;
      case 'large': return styles.messageLarge;
      default: return styles.messageMedium;
    }
  };

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.spinnerWrapper,
          {
            transform: [
              { rotate: spin },
              { scale: scale }
            ],
            width: getIconSize(),
            height: getIconSize(),
          }
        ]}
      >
        <Ionicons 
          name="sync" 
          size={getIconSize()} 
          color={theme.colors.primary} 
        />
      </Animated.View>
      
      {message && (
        <Animated.Text style={[getTextStyle(), { opacity: scale }]}>
          {message}
        </Animated.Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.xxlarge,
  },
  
  spinnerWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.large,
  },
  
  messageSmall: {
    ...theme.typography.paragraphSmall,
    color: theme.colors.text.secondary,
    textAlign: 'center',
  },
  
  messageMedium: {
    ...theme.typography.paragraph,
    color: theme.colors.text.secondary,
    textAlign: 'center',
  },
  
  messageLarge: {
    ...theme.typography.heading6,
    color: theme.colors.text.secondary,
    textAlign: 'center',
  },
});

export default LoadingIndicator;