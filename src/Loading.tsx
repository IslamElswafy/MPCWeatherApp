import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';

/**
 * Modern Loading component with animated elements
 */
const Loading: React.FC = () => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const spinAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Fade in animation
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();

    // Scale animation
    Animated.spring(scaleAnim, {
      toValue: 1,
      tension: 100,
      friction: 3,
      useNativeDriver: true,
    }).start();

    // Continuous spin animation
    const spinAnimation = Animated.loop(
      Animated.timing(spinAnim, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: true,
      }),
    );
    spinAnimation.start();

    return () => {
      spinAnimation.stop();
    };
  }, [fadeAnim, scaleAnim, spinAnim]);

  const spin = spinAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: fadeAnim,
          transform: [{ scale: scaleAnim }],
        },
      ]}
    >
      {/* Loading Card */}
      <View style={styles.loadingCard}>
        {/* Glassmorphism Background */}
        <View style={styles.glassmorphismBg} />

        {/* Loading Content */}
        <View style={styles.loadingContent}>
          {/* Custom Loading Spinner */}
          <View style={styles.spinnerContainer}>
            <Animated.View
              style={[styles.spinner, { transform: [{ rotate: spin }] }]}
            >
              <Text style={styles.spinnerEmoji}>🌤️</Text>
            </Animated.View>
          </View>

          {/* Loading Text */}
          <Text style={styles.loadingText}>Fetching weather data...</Text>
          <Text style={styles.subText}>Please wait a moment</Text>
        </View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 20,
  },
  loadingCard: {
    borderRadius: 24,
    overflow: 'hidden',
    position: 'relative',
  },
  glassmorphismBg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  },
  loadingContent: {
    padding: 32,
    alignItems: 'center',
    position: 'relative',
    zIndex: 1,
  },
  spinnerContainer: {
    marginBottom: 20,
  },
  spinner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  spinnerEmoji: {
    fontSize: 32,
  },
  loadingText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 8,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  subText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
  },
});

export default Loading;
