import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';

import { leaderboardRows } from '../../data/appData';
import { useTheme } from '../../context/ThemeContext';

const podiumData = [
  { name: 'Neo', points: '14.2k', color: '#bfb0c8', rank: 2, height: 120 },
  { name: 'Vortex', points: '18.5k', color: '#f4c700', rank: 1, height: 160 },
  { name: 'Pulse', points: '12.8k', color: '#c0092e', rank: 3, height: 100 },
];

export default function LeaderboardScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [activeTab, setActiveTab] = useState('Regional');

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.headerRow}>
        <View style={styles.headerLeft}>
          <View style={[styles.headerIcon, { backgroundColor: colors.warningSoft }]}>
            <Ionicons name="sparkles" size={16} color={colors.warning} />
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

      {/* Podium */}
      <View style={styles.podiumContainer}>
        {podiumData.map((player, index) => (
          <View
            key={player.name}
            style={[
              styles.podiumColumn,
              index === 1 && styles.podiumCenter,
            ]}
          >
            <View style={[styles.podiumAvatar, { backgroundColor: player.color }]}>
              <Ionicons name="diamond" size={18} color="#fff" />
              {player.rank === 1 && (
                <View style={[styles.crownBadge, { backgroundColor: colors.warning }]}>
                  <Text style={styles.crownText}>🏆</Text>
                </View>
              )}
              {player.rank === 3 && (
                <View style={[styles.rankBadge, { backgroundColor: colors.accent }]}>
                  <Text style={styles.rankBadgeText}>{player.rank}</Text>
                </View>
              )}
            </View>
            <Text style={[styles.podiumName, { color: colors.textPrimary }]}>{player.name}</Text>
            <Text style={[styles.podiumPoints, { color: colors.textSecondary }]}>{player.points}</Text>
            <View
              style={[
                styles.podiumBar,
                {
                  height: player.height,
                  backgroundColor: player.color,
                  borderTopLeftRadius: 16,
                  borderTopRightRadius: 16,
                },
              ]}
            />
          </View>
        ))}
      </View>

      {/* You're catching up banner */}
      <View style={[styles.catchUpBanner, { backgroundColor: colors.accent }]}>
        <View style={styles.catchUpLeft}>
          <View style={[styles.catchUpRank, { borderColor: 'rgba(255,255,255,0.3)' }]}>
            <Text style={styles.catchUpRankText}>42</Text>
          </View>
          <View>
            <Text style={styles.catchUpTitle}>You're catching{'\n'}up!</Text>
            <Text style={styles.catchUpSub}>Rank 42 • Top 5%{'\n'}this week</Text>
          </View>
        </View>
        <View style={[styles.viewAllBtn, { backgroundColor: colors.warning }]}>
          <Text style={styles.viewAllText}>View{'\n'}All</Text>
        </View>
      </View>

      {/* Challengers section */}
      <View style={styles.challengersHeader}>
        <Text style={[styles.challengersTitle, { color: colors.textPrimary }]}>Challengers</Text>
        <View style={styles.tabRow}>
          {['Global', 'Regional'].map((tab) => (
            <Pressable
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={[
                styles.tabPill,
                {
                  backgroundColor: activeTab === tab ? colors.accent : colors.surface,
                  borderColor: activeTab === tab ? colors.accent : colors.border,
                },
              ]}
            >
              <Text
                style={[
                  styles.tabText,
                  { color: activeTab === tab ? '#fff' : colors.textSecondary },
                ]}
              >
                {tab}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      {/* Challenger list */}
      <View style={styles.list}>
        {leaderboardRows.slice(0, 3).map((row, index) => {
          const trend = index === 0 ? 12 : index === 1 ? -2 : 0;
          const trendColor = trend > 0 ? colors.success : trend < 0 ? colors.danger : colors.textMuted;

          return (
            <View
              key={row.id}
              style={[
                styles.row,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                },
              ]}
            >
              <Text style={[styles.rowRank, { color: colors.textMuted }]}>{index + 4}</Text>
              <View style={[styles.rowAvatar, { backgroundColor: index === 0 ? colors.warningSoft : index === 1 ? colors.aquaSoft : colors.accentSoft }]}>
                <Ionicons
                  name={index === 0 ? 'planet' : index === 1 ? 'shield' : 'earth'}
                  size={18}
                  color={index === 0 ? colors.warning : index === 1 ? colors.aqua : colors.accent}
                />
              </View>
              <View style={styles.rowInfo}>
                <Text style={[styles.rowName, { color: colors.textPrimary }]}>
                  {index === 0 ? 'Cosmic_Ray' : index === 1 ? 'GeoKnight' : 'LoopMaster'}
                </Text>
                <Text style={[styles.rowPoints, { color: colors.textSecondary }]}>
                  {index === 0 ? '9.4k' : index === 1 ? '8.9k' : '8.1k'} points
                </Text>
              </View>
              <View style={styles.trendWrap}>
                {trend !== 0 && (
                  <Ionicons
                    name={trend > 0 ? 'trending-up' : 'trending-down'}
                    size={14}
                    color={trendColor}
                  />
                )}
                <Text style={[styles.trendText, { color: trendColor }]}>
                  {trend > 0 ? `+${trend}` : trend < 0 ? `${trend}` : `– 0`}
                </Text>
              </View>
            </View>
          );
        })}
      </View>

      {/* Badge cards */}
      <View style={styles.badgeRow}>
        <View style={[styles.badgeCard, { backgroundColor: colors.yellowCard }]}>
          <View style={[styles.badgeIcon, { backgroundColor: colors.warningSoft }]}>
            <Ionicons name="flash" size={18} color={colors.warning} />
          </View>
          <Text style={[styles.badgeTitle, { color: colors.textPrimary }]}>Top Scorer</Text>
          <Text style={[styles.badgeSub, { color: colors.textSecondary }]}>3 days in a row</Text>
        </View>
        <View style={[styles.badgeCard, { backgroundColor: colors.pinkCard }]}>
          <View style={[styles.badgeIcon, { backgroundColor: colors.accentSoft }]}>
            <Ionicons name="flame" size={18} color={colors.accent} />
          </View>
          <Text style={[styles.badgeTitle, { color: colors.textPrimary }]}>Hot Streak</Text>
          <Text style={[styles.badgeSub, { color: colors.textSecondary }]}>25 Scan Combo</Text>
        </View>
      </View>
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
    marginBottom: 20,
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
  podiumContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end',
    marginBottom: 16,
    paddingTop: 20,
  },
  podiumColumn: {
    alignItems: 'center',
    flex: 1,
  },
  podiumCenter: {
    marginTop: -20,
  },
  podiumAvatar: {
    width: 50,
    height: 50,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
    zIndex: 2,
  },
  crownBadge: {
    position: 'absolute',
    top: -8,
    right: -8,
    width: 22,
    height: 22,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  crownText: {
    fontSize: 10,
  },
  rankBadge: {
    position: 'absolute',
    top: -6,
    right: -6,
    width: 20,
    height: 20,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rankBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '800',
  },
  podiumName: {
    fontSize: 13,
    fontWeight: '800',
    marginBottom: 2,
  },
  podiumPoints: {
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 8,
  },
  podiumBar: {
    width: '80%',
  },
  catchUpBanner: {
    flexDirection: 'row',
    borderRadius: 18,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  catchUpLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  catchUpRank: {
    width: 44,
    height: 44,
    borderRadius: 999,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  catchUpRankText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '900',
  },
  catchUpTitle: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '800',
    lineHeight: 18,
  },
  catchUpSub: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 11,
    fontWeight: '600',
    lineHeight: 15,
    marginTop: 2,
  },
  viewAllBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
  },
  viewAllText: {
    color: '#1a0a12',
    fontSize: 13,
    fontWeight: '800',
    textAlign: 'center',
    lineHeight: 17,
  },
  challengersHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  challengersTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  tabRow: {
    flexDirection: 'row',
    gap: 6,
  },
  tabPill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
  },
  tabText: {
    fontSize: 12,
    fontWeight: '700',
  },
  list: {
    gap: 8,
    marginBottom: 16,
  },
  row: {
    borderWidth: 1,
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowRank: {
    fontSize: 14,
    fontWeight: '800',
    width: 24,
  },
  rowAvatar: {
    width: 38,
    height: 38,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  rowInfo: {
    flex: 1,
  },
  rowName: {
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 2,
  },
  rowPoints: {
    fontSize: 12,
    fontWeight: '600',
  },
  trendWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  trendText: {
    fontSize: 13,
    fontWeight: '700',
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 10,
  },
  badgeCard: {
    flex: 1,
    borderRadius: 16,
    padding: 14,
  },
  badgeIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  badgeTitle: {
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 2,
  },
  badgeSub: {
    fontSize: 11,
    fontWeight: '600',
  },
});
