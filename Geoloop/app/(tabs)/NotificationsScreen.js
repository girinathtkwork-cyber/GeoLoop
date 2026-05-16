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

// TODO: Replace with backend API when notification endpoints are ready
const notificationService = {
  async getAll() { return []; },
  async markRead(id) { return true; },
  async markAllRead() { return true; },
};

const ICON_MAP = {
  territory_attack: { name: 'warning', color: 'accent', bg: 'accentSoft' },
  friend_request: { name: 'people', color: 'aqua', bg: 'aquaSoft' },
  mission_complete: { name: 'checkmark-circle', color: 'success', bg: 'greenCard' },
  rank_change: { name: 'trending-up', color: 'warning', bg: 'warningSoft' },
};

export default function NotificationsScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNotifications();
  }, []);

  async function loadNotifications() {
    const data = await notificationService.getAll();
    setNotifications(data);
    setLoading(false);
  }

  async function handleMarkAllRead() {
    await notificationService.markAllRead();
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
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
        <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>Notifications</Text>
        <Pressable onPress={handleMarkAllRead}>
          <Text style={[styles.markAll, { color: colors.accent }]}>Read all</Text>
        </Pressable>
      </View>

      {notifications.length === 0 && !loading && (
        <View style={styles.emptyState}>
          <Ionicons name="notifications-off-outline" size={48} color={colors.textMuted} />
          <Text style={[styles.emptyText, { color: colors.textMuted }]}>No notifications yet</Text>
        </View>
      )}

      {notifications.map((notif) => {
        const iconConfig = ICON_MAP[notif.type] || ICON_MAP.rank_change;
        return (
          <Pressable
            key={notif.id}
            onPress={async () => {
              await notificationService.markRead(notif.id);
              setNotifications((prev) =>
                prev.map((n) => (n.id === notif.id ? { ...n, read: true } : n))
              );
            }}
            style={({ pressed }) => [
              styles.notifCard,
              {
                backgroundColor: notif.read ? colors.surface : colors.surfaceElevated,
                borderColor: colors.border,
                opacity: pressed ? 0.9 : 1,
              },
            ]}
          >
            <View style={[styles.notifIcon, { backgroundColor: colors[iconConfig.bg] }]}>
              <Ionicons name={iconConfig.name} size={18} color={colors[iconConfig.color]} />
            </View>
            <View style={styles.notifInfo}>
              <Text style={[styles.notifTitle, { color: colors.textPrimary }]}>{notif.title}</Text>
              <Text style={[styles.notifBody, { color: colors.textSecondary }]}>{notif.body}</Text>
              <Text style={[styles.notifTime, { color: colors.textMuted }]}>{formatTime(notif.createdAt)}</Text>
            </View>
            {!notif.read && <View style={[styles.unreadDot, { backgroundColor: colors.accent }]} />}
          </Pressable>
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
  markAll: { fontSize: 13, fontWeight: '700' },
  emptyState: { alignItems: 'center', marginTop: 80, gap: 12 },
  emptyText: { fontSize: 15, fontWeight: '600' },
  notifCard: {
    flexDirection: 'row', alignItems: 'flex-start', borderWidth: 1, borderRadius: 16,
    padding: 14, marginBottom: 8,
  },
  notifIcon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  notifInfo: { flex: 1 },
  notifTitle: { fontSize: 14, fontWeight: '800', marginBottom: 3 },
  notifBody: { fontSize: 13, fontWeight: '500', lineHeight: 18, marginBottom: 4 },
  notifTime: { fontSize: 11, fontWeight: '600' },
  unreadDot: { width: 8, height: 8, borderRadius: 999, marginTop: 4 },
});
