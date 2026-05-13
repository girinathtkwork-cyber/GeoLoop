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

import { dailyStats, missionCards, achievements } from '../../data/appData';
import { useTheme } from '../../context/ThemeContext';

export default function DashboardScreen() {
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
        <View style={styles.headerLeft}>
          <View style={[styles.headerIcon, { backgroundColor: colors.accent }]}>
            <Ionicons name="flame" size={18} color="#fff" />
          </View>
          <Text style={[styles.brand, { color: colors.accent }]}>GeoLoop</Text>
        </View>
        <View style={styles.headerRight}>
          <Pressable
            onPress={() => router.push('/(tabs)/NotificationsScreen')}
            style={[styles.settingsBtn, { backgroundColor: colors.surface }]}
          >
            <Ionicons name="notifications-outline" size={20} color={colors.textMuted} />
            <View style={[styles.notifDot, { backgroundColor: colors.accent }]} />
          </Pressable>
          <Pressable
            onPress={() => router.push('/(tabs)/profile/settings')}
            style={[styles.settingsBtn, { backgroundColor: colors.surface }]}
          >
            <Ionicons name="settings-outline" size={20} color={colors.textMuted} />
          </Pressable>
        </View>
      </View>

      {/* Level / XP section */}
      <View style={styles.levelSection}>
        <View style={styles.levelLeft}>
          <Text style={[styles.levelKicker, { color: colors.textMuted }]}>LEVEL 14 EXPLORER</Text>
          <Text style={[styles.headline, { color: colors.textPrimary }]}>High-Energy{'\n'}Mode</Text>
        </View>
        <View style={styles.xpRight}>
          <View style={[styles.xpDot, { backgroundColor: colors.aqua }]} />
          <Text style={[styles.xpNumber, { color: colors.textPrimary }]}>2,450</Text>
          <Text style={[styles.xpLabel, { color: colors.textMuted }]}>XP</Text>
        </View>
      </View>

      {/* XP Progress bar */}
      <View style={[styles.xpTrack, { backgroundColor: colors.aquaSoft }]}>
        <View style={[styles.xpFill, { backgroundColor: colors.aqua }]} />
      </View>

      {/* Daily Missions Section */}
      <View style={[styles.missionsCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={styles.missionsHeader}>
          <View style={styles.missionsHeaderLeft}>
            <Text style={styles.missionsIcon}>🏆</Text>
            <Text style={[styles.missionsTitle, { color: colors.textPrimary }]}>Daily Missions</Text>
          </View>
          <View style={[styles.newBadge, { backgroundColor: colors.aqua }]}>
            <Text style={styles.newBadgeText}>NEW!</Text>
          </View>
        </View>
        <Text style={[styles.missionsSubtext, { color: colors.textSecondary }]}>
          3 Tasks remaining for today
        </Text>

        {/* Mission items */}
        {missionCards.slice(0, 2).map((mission) => {
          const toneColor =
            mission.tone === 'aqua'
              ? colors.aqua
              : mission.tone === 'warning'
                ? colors.warning
                : colors.accent;

          const iconName = mission.tone === 'aqua' ? 'compass' : 'flash';
          const iconBg = mission.tone === 'aqua' ? colors.aquaSoft : colors.warningSoft;
          const iconColor = mission.tone === 'aqua' ? colors.aqua : colors.warning;

          return (
            <Pressable
              key={mission.id}
              onPress={() => router.push('/(tabs)/MissionsScreen')}
              style={({ pressed }) => [
                styles.missionItem,
                {
                  backgroundColor: colors.card,
                  opacity: pressed ? 0.9 : 1,
                },
              ]}
            >
              <View style={[styles.missionIcon, { backgroundColor: iconBg }]}>
                <Ionicons name={iconName} size={20} color={iconColor} />
              </View>
              <View style={styles.missionInfo}>
                <Text style={[styles.missionName, { color: colors.textPrimary }]}>
                  {mission.title === 'Morning Sprint' ? 'Morning\nSprinter' : 'Local Landmark'}
                </Text>
                <Text style={[styles.missionDesc, { color: colors.textSecondary }]}>
                  {mission.subtitle}
                </Text>
              </View>
              <Text style={[styles.missionReward, { color: toneColor }]}>
                +{mission.reward} XP
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* Quick Stats Section */}
      <View style={[styles.statsCard, { backgroundColor: colors.yellowCard }]}>
        <View style={styles.statsHeaderRow}>
          <Text style={styles.statsIcon}>📊</Text>
          <Text style={[styles.statsTitle, { color: colors.textPrimary }]}>Quick Stats</Text>
        </View>

        <View style={styles.statsGrid}>
          <View style={[styles.statBox, { backgroundColor: colors.surface }]}>
            <Text style={[styles.statValue, { color: colors.textPrimary }]}>8.4</Text>
            <Text style={[styles.statLabel, { color: colors.textMuted }]}>KILOMETERS</Text>
          </View>
          <View style={[styles.statBox, { backgroundColor: colors.surface }]}>
            <Text style={[styles.statValue, { color: colors.textPrimary }]}>1,240</Text>
            <Text style={[styles.statLabel, { color: colors.textMuted }]}>ENERGY</Text>
          </View>
        </View>

        <View style={[styles.rankBox, { backgroundColor: colors.surface }]}>
          <Text style={[styles.rankValue, { color: colors.textPrimary }]}>Rank #4</Text>
          <Text style={[styles.rankLabel, { color: colors.textMuted }]}>GLOBAL DIVISION</Text>
        </View>
      </View>

      {/* Recent Achievements */}
      <View style={[styles.achievementsCard, { backgroundColor: colors.greenCard }]}>
        <View style={styles.achievementsHeader}>
          <View style={styles.achievementsHeaderLeft}>
            <Text style={styles.achieveIcon}>🎯</Text>
            <Text style={[styles.achieveTitle, { color: colors.textPrimary }]}>
              Recent{'\n'}Achievements
            </Text>
          </View>
          <Pressable>
            <Text style={[styles.viewAll, { color: colors.textSecondary }]}>View{'\n'}All</Text>
          </Pressable>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.achieveScroll}>
          {achievements.map((a) => (
            <View
              key={a.id}
              style={[styles.achieveBadge, { backgroundColor: colors.surface }]}
            >
              <View style={[styles.achieveBadgeIcon, { backgroundColor: colors.warningSoft }]}>
                <Ionicons
                  name={a.id === 'a1' ? 'time-outline' : a.id === 'a2' ? 'people-outline' : 'trending-up-outline'}
                  size={20}
                  color={colors.warning}
                />
              </View>
              <Text style={[styles.achieveBadgeText, { color: colors.textPrimary }]} numberOfLines={1}>
                {a.title}
              </Text>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Start Tracking CTA */}
      <Pressable
        onPress={() => router.push('/(tabs)/LiveTrackingScreen')}
        style={({ pressed }) => [
          styles.ctaButton,
          {
            backgroundColor: colors.accent,
            opacity: pressed ? 0.9 : 1,
            transform: [{ scale: pressed ? 0.98 : 1 }],
          },
        ]}
      >
        <View style={styles.ctaContent}>
          <View style={styles.ctaLeft}>
            <View style={[styles.ctaDot, { backgroundColor: 'rgba(255,255,255,0.3)' }]}>
              <Ionicons name="navigate" size={16} color="#fff" />
            </View>
            <Text style={styles.ctaText}>START{'\n'}TRACKING</Text>
          </View>
          <View style={[styles.ctaArrow, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
            <Ionicons name="arrow-forward" size={20} color="#fff" />
          </View>
        </View>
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
    marginBottom: 18,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  headerIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brand: {
    fontSize: 26,
    fontWeight: '900',
    fontStyle: 'italic',
  },
  settingsBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  headerRight: {
    flexDirection: 'row',
    gap: 8,
  },
  notifDot: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 8,
    height: 8,
    borderRadius: 999,
  },
  levelSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  levelLeft: {
    flex: 1,
  },
  levelKicker: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 4,
  },
  headline: {
    fontSize: 28,
    fontWeight: '900',
    lineHeight: 34,
  },
  xpRight: {
    alignItems: 'flex-end',
  },
  xpDot: {
    width: 14,
    height: 14,
    borderRadius: 999,
    marginBottom: 4,
  },
  xpNumber: {
    fontSize: 24,
    fontWeight: '900',
  },
  xpLabel: {
    fontSize: 12,
    fontWeight: '700',
  },
  xpTrack: {
    height: 8,
    borderRadius: 999,
    overflow: 'hidden',
    marginBottom: 20,
  },
  xpFill: {
    width: '64%',
    height: '100%',
    borderRadius: 999,
  },
  missionsCard: {
    borderRadius: 22,
    borderWidth: 1,
    padding: 16,
    marginBottom: 14,
  },
  missionsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  missionsHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  missionsIcon: {
    fontSize: 18,
  },
  missionsTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  newBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  newBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  missionsSubtext: {
    fontSize: 13,
    fontWeight: '500',
    marginTop: 4,
    marginBottom: 14,
  },
  missionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    padding: 12,
    marginBottom: 8,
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
  missionName: {
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 2,
  },
  missionDesc: {
    fontSize: 12,
    fontWeight: '500',
  },
  missionReward: {
    fontSize: 13,
    fontWeight: '800',
  },
  statsCard: {
    borderRadius: 22,
    padding: 16,
    marginBottom: 14,
  },
  statsHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 14,
  },
  statsIcon: {
    fontSize: 18,
  },
  statsTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 10,
  },
  statBox: {
    flex: 1,
    borderRadius: 16,
    padding: 14,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 22,
    fontWeight: '900',
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  rankBox: {
    borderRadius: 16,
    padding: 14,
    alignItems: 'center',
  },
  rankValue: {
    fontSize: 20,
    fontWeight: '900',
    marginBottom: 2,
  },
  rankLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  achievementsCard: {
    borderRadius: 22,
    padding: 16,
    marginBottom: 14,
  },
  achievementsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 14,
  },
  achievementsHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  achieveIcon: {
    fontSize: 18,
  },
  achieveTitle: {
    fontSize: 17,
    fontWeight: '800',
    lineHeight: 22,
  },
  viewAll: {
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'right',
  },
  achieveScroll: {
    marginLeft: -4,
  },
  achieveBadge: {
    alignItems: 'center',
    width: 80,
    marginRight: 12,
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 6,
  },
  achieveBadgeIcon: {
    width: 40,
    height: 40,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  achieveBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
  },
  ctaButton: {
    borderRadius: 20,
    padding: 16,
    shadowColor: '#c0092e',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 6,
  },
  ctaContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ctaLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  ctaDot: {
    width: 36,
    height: 36,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 1,
    lineHeight: 18,
  },
  ctaArrow: {
    width: 40,
    height: 40,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
