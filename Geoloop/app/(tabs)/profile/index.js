import React, { useEffect, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';

import { achievements, profileStats as fallbackStats } from '../../../data/appData';
import { useTheme } from '../../../context/ThemeContext';
import { useAuth } from '../../../context/AuthContext';
import { useToast } from '../../../context/ToastContext';
import * as api from '../../../lib/api';

export default function PlayerProfileScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { user } = useAuth();
  const toast = useToast();

  const [profile, setProfile] = useState(null);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    if (user?.id) loadData();
  }, [user?.id]);

  async function loadData() {
    try {
      const [p, s] = await Promise.all([
        api.getProfile(user.id),
        api.getStats(user.id),
      ]);
      setProfile(p);
      setStats(s);
    } catch (e) {
      toast.warning('Profile data unavailable — showing cached stats');
    }
  }

  const username = profile?.username || user?.user_metadata?.username || 'Explorer';
  const level = profile?.level ?? 1;
  const xp = profile?.xp ?? 0;
  const loopPoints = stats?.loop_points ?? 0;

  // Build stats grid from real data, fallback to mock if not loaded
  const profileStats = stats
    ? [
        { id: 'p1', label: 'Missions', value: String(stats.missions_completed ?? 0) },
        { id: 'p2', label: 'Travelled', value: `${stats.distance_travelled ?? 0} km` },
        { id: 'p3', label: 'Energy', value: String(stats.energy ?? 0) },
        { id: 'p4', label: 'Rank', value: stats.global_rank ? `#${stats.global_rank}` : '—' },
      ]
    : fallbackStats;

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
            <Ionicons name="flame" size={16} color="#fff" />
          </View>
          <Text style={[styles.brand, { color: colors.accent }]}>GeoLoop</Text>
        </View>
        <Pressable
          onPress={() => router.push('/(tabs)/profile/settings')}
          style={[styles.settingsBtn, { backgroundColor: colors.surface }]}
        >
          <Ionicons name="settings-outline" size={20} color={colors.textMuted} />
        </Pressable>
      </View>

      {/* Hero Card */}
      <View style={[styles.heroCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={[styles.avatar, { backgroundColor: colors.accent }]}>
          <Ionicons name="rocket" size={40} color="#fff" />
        </View>

        <Text style={[styles.name, { color: colors.textPrimary }]}>{username}</Text>
        <Text style={[styles.role, { color: colors.textSecondary }]}>Level {level} Explorer</Text>

        <View style={styles.pillRow}>
          <View style={[styles.pointsPill, { backgroundColor: colors.warning }]}>
            <Ionicons name="star" size={14} color="#1a0a12" />
            <Text style={styles.pointsText}>{loopPoints.toLocaleString()} Loop Points</Text>
          </View>
          <View style={[styles.rankPill, { backgroundColor: colors.aqua }]}>
            <Ionicons name="globe-outline" size={14} color="#0f1a2d" />
            <Text style={styles.rankText}>Top 5% Globally</Text>
          </View>
        </View>
      </View>

      {/* Stats Grid */}
      <View style={[styles.statsCard, { backgroundColor: colors.yellowCard }]}>
        <Text style={[styles.sectionHeader, { color: colors.textPrimary }]}>
          📊  Explorer Stats
        </Text>
        <View style={styles.statsGrid}>
          {profileStats.map((stat) => (
            <View key={stat.id} style={[styles.statCell, { backgroundColor: colors.surface }]}>
              <Text style={[styles.statValue, { color: colors.accent }]}>{stat.value}</Text>
              <Text style={[styles.statLabel, { color: colors.textMuted }]}>{stat.label}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Achievements */}
      <View style={[styles.achieveSection, { backgroundColor: colors.greenCard }]}>
        <Text style={[styles.sectionHeader, { color: colors.textPrimary }]}>
          🏆  Achievements
        </Text>
        <View style={styles.achieveList}>
          {achievements.map((achievement) => (
            <View
              key={achievement.id}
              style={[styles.achieveCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
            >
              <View style={[styles.achieveIcon, {
                backgroundColor: achievement.id === 'a1'
                  ? colors.warningSoft
                  : achievement.id === 'a2'
                    ? colors.aquaSoft
                    : colors.accentSoft,
              }]}>
                <Ionicons
                  name={achievement.id === 'a1' ? 'sunny' : achievement.id === 'a2' ? 'navigate' : 'flame'}
                  size={18}
                  color={achievement.id === 'a1'
                    ? colors.warning
                    : achievement.id === 'a2'
                      ? colors.aqua
                      : colors.accent}
                />
              </View>
              <View style={styles.achieveInfo}>
                <Text style={[styles.achieveTitle, { color: colors.textPrimary }]}>
                  {achievement.title}
                </Text>
                <Text style={[styles.achieveDetail, { color: colors.textSecondary }]}>
                  {achievement.detail}
                </Text>
              </View>
              <Ionicons name="checkmark-circle" size={20} color={colors.success} />
            </View>
          ))}
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <Pressable
          onPress={() => router.push('/(tabs)/LeaderboardScreen')}
          style={({ pressed }) => [
            styles.actionBtn,
            { backgroundColor: colors.accent, opacity: pressed ? 0.9 : 1 },
          ]}
        >
          <Ionicons name="trophy" size={16} color="#fff" />
          <Text style={styles.actionText}>Leaderboard</Text>
        </Pressable>
        <Pressable
          onPress={() => router.push('/(tabs)/profile/settings')}
          style={({ pressed }) => [
            styles.actionBtnOutline,
            { borderColor: colors.border, backgroundColor: colors.surface, opacity: pressed ? 0.9 : 1 },
          ]}
        >
          <Ionicons name="settings-outline" size={16} color={colors.textPrimary} />
          <Text style={[styles.actionTextOutline, { color: colors.textPrimary }]}>Settings</Text>
        </Pressable>
      </View>

      {/* More actions */}
      <View style={styles.quickActions}>
        <Pressable
          onPress={() => router.push('/(tabs)/profile/edit')}
          style={({ pressed }) => [
            styles.actionBtnOutline,
            { borderColor: colors.border, backgroundColor: colors.surface, opacity: pressed ? 0.9 : 1 },
          ]}
        >
          <Ionicons name="create-outline" size={16} color={colors.textPrimary} />
          <Text style={[styles.actionTextOutline, { color: colors.textPrimary }]}>Edit Profile</Text>
        </Pressable>
        <Pressable
          onPress={() => router.push('/(tabs)/FriendsScreen')}
          style={({ pressed }) => [
            styles.actionBtnOutline,
            { borderColor: colors.border, backgroundColor: colors.surface, opacity: pressed ? 0.9 : 1 },
          ]}
        >
          <Ionicons name="people-outline" size={16} color={colors.textPrimary} />
          <Text style={[styles.actionTextOutline, { color: colors.textPrimary }]}>Friends</Text>
        </Pressable>
      </View>

      <Pressable
        onPress={() => router.push('/(tabs)/ActivityFeedScreen')}
        style={({ pressed }) => [
          styles.activityLink,
          { opacity: pressed ? 0.8 : 1 },
        ]}
      >
        <Ionicons name="newspaper-outline" size={14} color={colors.accent} />
        <Text style={[styles.activityLinkText, { color: colors.accent }]}>View Activity Feed →</Text>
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
  heroCard: {
    borderRadius: 24,
    borderWidth: 1,
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 16,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    shadowColor: '#c0092e',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 5,
  },
  name: {
    fontSize: 28,
    fontWeight: '900',
    marginBottom: 4,
  },
  role: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 16,
  },
  pillRow: {
    gap: 8,
    alignItems: 'center',
  },
  pointsPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 999,
  },
  pointsText: {
    color: '#1a0a12',
    fontSize: 13,
    fontWeight: '800',
  },
  rankPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 999,
  },
  rankText: {
    color: '#0f1a2d',
    fontSize: 13,
    fontWeight: '800',
  },
  statsCard: {
    borderRadius: 22,
    padding: 16,
    marginBottom: 14,
  },
  sectionHeader: {
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 12,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  statCell: {
    width: '48%',
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: 14,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '900',
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  achieveSection: {
    borderRadius: 22,
    padding: 16,
    marginBottom: 14,
  },
  achieveList: {
    gap: 8,
  },
  achieveCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1,
    padding: 12,
  },
  achieveIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  achieveInfo: {
    flex: 1,
  },
  achieveTitle: {
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 2,
  },
  achieveDetail: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '500',
  },
  quickActions: {
    flexDirection: 'row',
    gap: 10,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    height: 50,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: '#c0092e',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 3,
  },
  actionText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '800',
  },
  actionBtnOutline: {
    flex: 1,
    flexDirection: 'row',
    height: 50,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  actionTextOutline: {
    fontSize: 14,
    fontWeight: '800',
  },
  activityLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 14,
    paddingVertical: 10,
  },
  activityLinkText: {
    fontSize: 14,
    fontWeight: '700',
  },
});
