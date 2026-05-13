import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';

import { missionCards } from '../../data/appData';
import { useTheme } from '../../context/ThemeContext';

const missionIcons = ['flash', 'compass', 'moon'];
const missionIconBgKeys = ['warningSoft', 'aquaSoft', 'accentSoft'];
const missionIconColorKeys = ['warning', 'aqua', 'accent'];

export default function MissionsScreen() {
  const router = useRouter();
  const { colors } = useTheme();

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.headerRow}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={colors.textPrimary} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>Daily Missions</Text>
        <View style={{ width: 38 }} />
      </View>

      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        Stack XP fast by completing your most active tasks today.
      </Text>

      {/* Summary card */}
      <View style={[styles.summaryCard, { backgroundColor: colors.accent }]}>
        <View style={styles.summaryLeft}>
          <Text style={styles.summaryTitle}>3 Missions Active</Text>
          <Text style={styles.summarySub}>Complete all to earn bonus XP</Text>
        </View>
        <View style={[styles.summaryBadge, { backgroundColor: colors.warning }]}>
          <Text style={styles.summaryBadgeText}>+670 XP</Text>
        </View>
      </View>

      {/* Mission cards */}
      {missionCards.map((mission, index) => {
        const toneColor =
          mission.tone === 'aqua'
            ? colors.aqua
            : mission.tone === 'warning'
              ? colors.warning
              : colors.accent;

        const iconName = missionIcons[index] || 'flag';
        const iconBg = colors[missionIconBgKeys[index]] || colors.accentSoft;
        const iconColor = colors[missionIconColorKeys[index]] || colors.accent;

        return (
          <Pressable
            key={mission.id}
            onPress={() => router.push('/(tabs)/LiveTrackingScreen')}
            style={({ pressed }) => [
              styles.missionCard,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                opacity: pressed ? 0.9 : 1,
                transform: [{ scale: pressed ? 0.98 : 1 }],
              },
            ]}
          >
            <View style={styles.missionTop}>
              <View style={[styles.missionIcon, { backgroundColor: iconBg }]}>
                <Ionicons name={iconName} size={20} color={iconColor} />
              </View>
              <View style={styles.missionInfo}>
                <View style={styles.missionTitleRow}>
                  <Text style={[styles.missionTitle, { color: colors.textPrimary }]}>
                    {mission.title}
                  </Text>
                  <Text style={[styles.reward, { color: toneColor }]}>+{mission.reward} XP</Text>
                </View>
                <Text style={[styles.missionSubtitle, { color: colors.textSecondary }]}>
                  {mission.subtitle}
                </Text>
              </View>
            </View>

            <View style={styles.progressSection}>
              <View style={[styles.progressTrack, { backgroundColor: colors.card }]}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${Math.round(mission.progress * 100)}%`,
                      backgroundColor: toneColor,
                    },
                  ]}
                />
              </View>
              <Text style={[styles.progressText, { color: colors.textMuted }]}>
                {Math.round(mission.progress * 100)}%
              </Text>
            </View>
          </Pressable>
        );
      })}

      {/* Pro Tip card */}
      <View style={[styles.tipCard, { backgroundColor: colors.yellowCard }]}>
        <View style={styles.tipHeader}>
          <View style={[styles.tipIcon, { backgroundColor: colors.warningSoft }]}>
            <Ionicons name="bulb" size={18} color={colors.warning} />
          </View>
          <Text style={[styles.tipTitle, { color: colors.textPrimary }]}>Pro Tip</Text>
        </View>
        <Text style={[styles.tipText, { color: colors.textSecondary }]}>
          Activate live tracking while doing missions to gain combo multipliers.
        </Text>
      </View>

      {/* CTA */}
      <Pressable
        onPress={() => router.push('/(tabs)/LeaderboardScreen')}
        style={({ pressed }) => [
          styles.cta,
          {
            backgroundColor: colors.accent,
            opacity: pressed ? 0.9 : 1,
          },
        ]}
      >
        <Ionicons name="trophy" size={18} color="#fff" />
        <Text style={styles.ctaText}>See Global Leaderboard</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 18,
    paddingTop: 56,
    paddingBottom: 28,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
    marginBottom: 16,
    textAlign: 'center',
  },
  summaryCard: {
    flexDirection: 'row',
    borderRadius: 18,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
    shadowColor: '#c0092e',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 4,
  },
  summaryLeft: {
    flex: 1,
  },
  summaryTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 2,
  },
  summarySub: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 12,
    fontWeight: '600',
  },
  summaryBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    marginLeft: 10,
  },
  summaryBadgeText: {
    color: '#1a0a12',
    fontSize: 13,
    fontWeight: '800',
  },
  missionCard: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 14,
    marginBottom: 10,
  },
  missionTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  missionIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  missionInfo: {
    flex: 1,
  },
  missionTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  missionTitle: {
    fontSize: 16,
    fontWeight: '800',
  },
  reward: {
    fontSize: 13,
    fontWeight: '800',
  },
  missionSubtitle: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '500',
  },
  progressSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  progressTrack: {
    flex: 1,
    height: 8,
    borderRadius: 999,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
  },
  progressText: {
    fontSize: 11,
    fontWeight: '700',
    width: 32,
    textAlign: 'right',
  },
  tipCard: {
    borderRadius: 18,
    padding: 16,
    marginTop: 6,
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  tipIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tipTitle: {
    fontSize: 15,
    fontWeight: '800',
  },
  tipText: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '500',
  },
  cta: {
    marginTop: 16,
    height: 54,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
    shadowColor: '#c0092e',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 4,
  },
  ctaText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '800',
  },
});
