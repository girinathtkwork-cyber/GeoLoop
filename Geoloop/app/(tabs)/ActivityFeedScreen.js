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

import { useTheme } from '../../context/ThemeContext';

// TODO: Replace with backend API when activity feed endpoints are ready
const activityService = {
  async getFeed() { return []; },
};

const ICON_MAP = {
  territory_captured: { name: 'flag', color: 'success', bg: 'greenCard' },
  mission_complete: { name: 'checkmark-circle', color: 'aqua', bg: 'aquaSoft' },
  rank_up: { name: 'trending-up', color: 'warning', bg: 'warningSoft' },
  friend_added: { name: 'people', color: 'accent', bg: 'accentSoft' },
  territory_lost: { name: 'alert-circle', color: 'danger', bg: 'pinkCard' },
};

export default function ActivityFeedScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [feed, setFeed] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFeed();
  }, []);

  async function loadFeed() {
    const data = await activityService.getFeed();
    setFeed(data);
    setLoading(false);
  }

  function formatTime(timestamp) {
    const d = new Date(timestamp);
    const now = new Date();
    const diffH = Math.floor((now - d) / 3600000);
    if (diffH < 1) return 'Just now';
    if (diffH < 24) return `${diffH}h ago`;
    return `${Math.floor(diffH / 24)}d ago`;
  }

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.headerRow}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={colors.textPrimary} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>Activity</Text>
        <View style={{ width: 38 }} />
      </View>

      {feed.length === 0 && !loading && (
        <View style={styles.emptyState}>
          <Ionicons name="newspaper-outline" size={48} color={colors.textMuted} />
          <Text style={[styles.emptyText, { color: colors.textMuted }]}>No activity yet</Text>
        </View>
      )}

      {feed.map((item) => {
        const iconConfig = ICON_MAP[item.type] || ICON_MAP.mission_complete;
        return (
          <View
            key={item.id}
            style={[styles.feedCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
          >
            <View style={[styles.feedIcon, { backgroundColor: colors[iconConfig.bg] }]}>
              <Ionicons name={iconConfig.name} size={18} color={colors[iconConfig.color]} />
            </View>
            <View style={styles.feedInfo}>
              <Text style={[styles.feedTitle, { color: colors.textPrimary }]}>{item.title}</Text>
              <Text style={[styles.feedDetail, { color: colors.textSecondary }]}>{item.detail}</Text>
              <Text style={[styles.feedTime, { color: colors.textMuted }]}>{formatTime(item.timestamp)}</Text>
            </View>
            {item.xp !== 0 && (
              <View style={[styles.xpPill, { backgroundColor: item.xp > 0 ? colors.greenCard : colors.pinkCard }]}>
                <Text style={[styles.xpText, { color: item.xp > 0 ? colors.success : colors.danger }]}>
                  {item.xp > 0 ? '+' : ''}{item.xp} XP
                </Text>
              </View>
            )}
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: 18, paddingTop: 56, paddingBottom: 28 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 },
  backBtn: { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 20, fontWeight: '800' },
  emptyState: { alignItems: 'center', marginTop: 80, gap: 12 },
  emptyText: { fontSize: 15, fontWeight: '600' },
  feedCard: {
    flexDirection: 'row', alignItems: 'flex-start', borderWidth: 1, borderRadius: 16,
    padding: 14, marginBottom: 8,
  },
  feedIcon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  feedInfo: { flex: 1 },
  feedTitle: { fontSize: 14, fontWeight: '800', marginBottom: 3 },
  feedDetail: { fontSize: 13, fontWeight: '500', lineHeight: 18, marginBottom: 4 },
  feedTime: { fontSize: 11, fontWeight: '600' },
  xpPill: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, marginTop: 2 },
  xpText: { fontSize: 12, fontWeight: '800' },
});
