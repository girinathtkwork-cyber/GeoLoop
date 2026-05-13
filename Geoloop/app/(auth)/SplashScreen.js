import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Image,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';

import { useTheme } from '../../context/ThemeContext';

export default function SplashScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const progressAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 6,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.timing(progressAnim, {
      toValue: 1,
      duration: 2200,
      useNativeDriver: false,
    }).start();

    const timer = setTimeout(() => {
      router.replace('/(auth)/AccessPortalScreen');
    }, 2800);

    return () => clearTimeout(timer);
  }, [router]);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Dotted background pattern */}
      <View style={styles.dotsOverlay}>
        {Array.from({ length: 120 }).map((_, i) => (
          <View
            key={i}
            style={[
              styles.dot,
              {
                backgroundColor: colors.accent,
                opacity: 0.08,
                left: `${(i % 12) * 9}%`,
                top: `${Math.floor(i / 12) * 10}%`,
              },
            ]}
          />
        ))}
      </View>

      {/* Yellow glow top-left */}
      <View style={[styles.glow, { backgroundColor: colors.warningSoft, top: -40, left: -60, opacity: 0.5 }]} />

      {/* Decorative star */}
      <View style={styles.starContainer}>
        <Text style={[styles.starIcon, { color: colors.textMuted, opacity: 0.3 }]}>✦</Text>
      </View>

      {/* Decorative diamond */}
      <View style={styles.diamondContainer}>
        <View style={[styles.diamond, { backgroundColor: colors.pinkCard }]} />
      </View>

      <Animated.View
        style={[
          styles.logoWrap,
          {
            backgroundColor: colors.accent,
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <Image
          source={require('../../assets/images/icon.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </Animated.View>

      <Animated.Text style={[styles.title, { color: colors.accent, opacity: fadeAnim }]}>
        GeoLoop
      </Animated.Text>

      <Animated.View style={{ opacity: fadeAnim }}>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Your journey into the{' '}
          <Text style={[styles.subtitleBold, { color: colors.textPrimary }]}>unknown</Text>
          {'\n'}begins now.
        </Text>
      </Animated.View>

      {/* Decorative colored circles */}
      <View style={styles.circleRow}>
        <View style={[styles.colorCircle, { backgroundColor: colors.accent }]} />
        <View style={[styles.colorCircle, { backgroundColor: colors.warning }]} />
        <View style={[styles.colorCircle, { backgroundColor: colors.aqua }]} />
      </View>

      {/* Syncing Status */}
      <View style={styles.syncSection}>
        <Text style={[styles.syncText, { color: colors.textMuted }]}>
          SYNCING SATELLITES
        </Text>
        <View style={[styles.progressTrack, { backgroundColor: colors.accentSoft }]}>
          <Animated.View
            style={[
              styles.progressFill,
              { backgroundColor: colors.accent, width: progressWidth },
            ]}
          />
          <View
            style={[
              styles.progressAccent,
              { backgroundColor: colors.warning, right: 0 },
            ]}
          />
        </View>
      </View>

      {/* Decorative pastel circles */}
      <View style={styles.pastelRow}>
        <View style={[styles.pastelCircle, { backgroundColor: '#a7f3d0' }]} />
        <View style={[styles.pastelCircle, { backgroundColor: '#fef3c7', width: 30, height: 30 }]} />
        <View style={[styles.pastelCircle, { backgroundColor: '#fce7f3' }]} />
      </View>

      {/* Footer */}
      <Text style={[styles.footer, { color: colors.textMuted }]}>
        © 2024 GEOLOOP EXPEDITIONS
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  dotsOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  dot: {
    position: 'absolute',
    width: 3,
    height: 3,
    borderRadius: 999,
  },
  glow: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 999,
  },
  starContainer: {
    position: 'absolute',
    top: 80,
    right: 60,
  },
  starIcon: {
    fontSize: 60,
  },
  diamondContainer: {
    position: 'absolute',
    bottom: 180,
    left: 40,
  },
  diamond: {
    width: 24,
    height: 24,
    borderRadius: 6,
    transform: [{ rotate: '45deg' }],
  },
  logoWrap: {
    width: 110,
    height: 110,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    shadowColor: '#c0092e',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  logo: {
    width: 60,
    height: 60,
    tintColor: '#fff',
  },
  title: {
    fontSize: 42,
    fontWeight: '900',
    fontStyle: 'italic',
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 17,
    fontWeight: '400',
    textAlign: 'center',
    lineHeight: 26,
    fontStyle: 'italic',
  },
  subtitleBold: {
    fontWeight: '800',
    textDecorationLine: 'underline',
  },
  circleRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 40,
    alignItems: 'center',
  },
  colorCircle: {
    width: 14,
    height: 14,
    borderRadius: 999,
  },
  syncSection: {
    marginTop: 28,
    alignItems: 'center',
    width: '60%',
  },
  syncText: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 2,
    marginBottom: 10,
  },
  progressTrack: {
    width: '100%',
    height: 8,
    borderRadius: 999,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
  },
  progressAccent: {
    position: 'absolute',
    top: 0,
    width: '25%',
    height: '100%',
  },
  pastelRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 36,
    alignItems: 'center',
  },
  pastelCircle: {
    width: 26,
    height: 26,
    borderRadius: 999,
    opacity: 0.7,
  },
  footer: {
    position: 'absolute',
    bottom: 40,
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1.5,
  },
});
