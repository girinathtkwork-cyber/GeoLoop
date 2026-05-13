import React, { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';

import { useTheme } from '../../context/ThemeContext';

const STEPS = [
  {
    icon: 'location-outline',
    title: 'Location Access',
    detail: 'GeoLoop needs your location to track walks, capture territories, and show nearby zones.',
    permission: 'location',
  },
  {
    icon: 'fitness-outline',
    title: 'Motion & Activity',
    detail: 'We use motion sensors to detect walking vs. driving for anti-cheat and accurate tracking.',
    permission: 'motion',
  },
  {
    icon: 'notifications-outline',
    title: 'Push Notifications',
    detail: 'Get alerted when your territory is attacked, missions drop, or friends connect.',
    permission: 'notifications',
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [currentStep, setCurrentStep] = useState(0);
  const [granted, setGranted] = useState({});

  const step = STEPS[currentStep];
  const isLast = currentStep === STEPS.length - 1;

  function handleGrant() {
    // TODO: Actually request permissions using expo-location, expo-sensors, expo-notifications
    setGranted((prev) => ({ ...prev, [step.permission]: true }));
    if (isLast) {
      router.replace('/(tabs)/DashboardScreen');
    } else {
      setCurrentStep((prev) => prev + 1);
    }
  }

  function handleSkip() {
    if (isLast) {
      router.replace('/(tabs)/DashboardScreen');
    } else {
      setCurrentStep((prev) => prev + 1);
    }
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Decorative blobs */}
      <View style={[styles.blob1, { backgroundColor: colors.accentSoft }]} />
      <View style={[styles.blob2, { backgroundColor: colors.warningSoft }]} />

      {/* Step indicator */}
      <View style={styles.stepRow}>
        {STEPS.map((_, i) => (
          <View
            key={i}
            style={[
              styles.stepDot,
              {
                backgroundColor: i <= currentStep ? colors.accent : colors.border,
                width: i === currentStep ? 28 : 8,
              },
            ]}
          />
        ))}
      </View>

      {/* Step content */}
      <View style={styles.center}>
        <View style={[styles.iconCircle, { backgroundColor: colors.accentSoft }]}>
          <Ionicons name={step.icon} size={48} color={colors.accent} />
        </View>

        <Text style={[styles.stepTitle, { color: colors.textPrimary }]}>{step.title}</Text>
        <Text style={[styles.stepDetail, { color: colors.textSecondary }]}>{step.detail}</Text>

        {granted[step.permission] && (
          <View style={[styles.grantedBadge, { backgroundColor: colors.greenCard }]}>
            <Ionicons name="checkmark-circle" size={16} color={colors.success} />
            <Text style={[styles.grantedText, { color: colors.success }]}>Granted</Text>
          </View>
        )}
      </View>

      {/* Actions */}
      <View style={styles.actions}>
        <Pressable
          onPress={handleGrant}
          style={({ pressed }) => [
            styles.grantBtn,
            { backgroundColor: colors.accent, opacity: pressed ? 0.9 : 1 },
          ]}
        >
          <Ionicons name="shield-checkmark" size={18} color="#fff" />
          <Text style={styles.grantBtnText}>
            {granted[step.permission] ? (isLast ? 'Start Exploring' : 'Next') : 'Allow Access'}
          </Text>
        </Pressable>

        {!granted[step.permission] && (
          <Pressable onPress={handleSkip}>
            <Text style={[styles.skipText, { color: colors.textMuted }]}>Skip for now</Text>
          </Pressable>
        )}
      </View>

      {/* Step counter */}
      <Text style={[styles.stepCounter, { color: colors.textMuted }]}>
        {currentStep + 1} of {STEPS.length}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24, paddingTop: 80 },
  blob1: { position: 'absolute', top: -60, right: -60, width: 200, height: 200, borderRadius: 999, opacity: 0.5 },
  blob2: { position: 'absolute', bottom: -40, left: -40, width: 160, height: 160, borderRadius: 999, opacity: 0.4 },
  stepRow: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginBottom: 50 },
  stepDot: { height: 8, borderRadius: 999 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  iconCircle: {
    width: 100, height: 100, borderRadius: 30,
    alignItems: 'center', justifyContent: 'center', marginBottom: 24,
  },
  stepTitle: { fontSize: 26, fontWeight: '900', marginBottom: 12, textAlign: 'center' },
  stepDetail: { fontSize: 15, lineHeight: 22, fontWeight: '500', textAlign: 'center', paddingHorizontal: 10 },
  grantedBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10, marginTop: 18,
  },
  grantedText: { fontSize: 13, fontWeight: '700' },
  actions: { alignItems: 'center', marginBottom: 30 },
  grantBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    width: '100%', height: 56, borderRadius: 18,
    shadowColor: '#c0092e', shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25, shadowRadius: 12, elevation: 4,
  },
  grantBtnText: { color: '#fff', fontSize: 16, fontWeight: '800' },
  skipText: { fontSize: 14, fontWeight: '600', marginTop: 16 },
  stepCounter: { fontSize: 12, fontWeight: '600', textAlign: 'center', marginBottom: 40 },
});
