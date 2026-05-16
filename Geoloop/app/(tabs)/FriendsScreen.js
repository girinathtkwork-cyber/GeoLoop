import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { useTheme } from '../../context/ThemeContext';

// TODO: Replace with backend API when friend endpoints are ready
const friendService = {
  async getFriends() { return []; },
  async getPendingRequests() { return []; },
  async searchUsers(q) { return []; },
  async sendRequest(id) { return true; },
  async acceptRequest(id) { return true; },
  async rejectRequest(id) { return true; },
};

export default function FriendsScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [tab, setTab] = useState('friends');
  const [friends, setFriends] = useState([]);
  const [pending, setPending] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => { loadData(); }, []);

  async function loadData() {
    const [f, p] = await Promise.all([friendService.getFriends(), friendService.getPendingRequests()]);
    setFriends(f); setPending(p);
  }

  async function handleSearch(q) {
    setSearchQuery(q);
    if (q.length >= 2) { setSearchResults(await friendService.searchUsers(q)); }
    else { setSearchResults([]); }
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.headerRow}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}><Ionicons name="arrow-back" size={22} color={colors.textPrimary} /></Pressable>
        <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>Friends</Text>
        <View style={{ width: 38 }} />
      </View>

      <View style={[styles.searchWrap, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Ionicons name="search" size={18} color={colors.textMuted} />
        <TextInput placeholder="Search explorers..." placeholderTextColor={colors.textMuted} style={[styles.searchInput, { color: colors.textPrimary }]} value={searchQuery} onChangeText={handleSearch} autoCapitalize="none" />
      </View>

      {searchResults.length > 0 && (
        <View style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Search Results</Text>
          {searchResults.map((user) => (
            <View key={user.id} style={styles.userRow}>
              <View style={[styles.avatar, { backgroundColor: colors.aquaSoft }]}><Ionicons name="person" size={16} color={colors.aqua} /></View>
              <View style={styles.userInfo}><Text style={[styles.userName, { color: colors.textPrimary }]}>{user.username}</Text><Text style={[styles.userLevel, { color: colors.textMuted }]}>Level {user.level}</Text></View>
              <Pressable onPress={() => friendService.sendRequest(user.id)} style={[styles.addBtn, { backgroundColor: colors.accent }]}><Ionicons name="person-add" size={14} color="#fff" /></Pressable>
            </View>
          ))}
        </View>
      )}

      <View style={styles.tabRow}>
        {['friends', 'pending'].map((t) => (
          <Pressable key={t} onPress={() => setTab(t)} style={[styles.tabPill, { backgroundColor: tab === t ? colors.accent : colors.surface, borderColor: tab === t ? colors.accent : colors.border }]}>
            <Text style={[styles.tabText, { color: tab === t ? '#fff' : colors.textSecondary }]}>{t === 'friends' ? `Friends (${friends.length})` : `Pending (${pending.length})`}</Text>
          </Pressable>
        ))}
      </View>

      {tab === 'friends' && friends.map((f) => (
        <View key={f.id} style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={[styles.avatar, { backgroundColor: colors.accentSoft }]}><Ionicons name="person" size={18} color={colors.accent} /></View>
          <View style={styles.userInfo}><Text style={[styles.userName, { color: colors.textPrimary }]}>{f.username}</Text><Text style={[styles.userLevel, { color: colors.textMuted }]}>Level {f.level}</Text></View>
          <View style={[styles.dot, { backgroundColor: colors.success }]} />
        </View>
      ))}

      {tab === 'pending' && pending.map((r) => (
        <View key={r.id} style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={[styles.avatar, { backgroundColor: colors.warningSoft }]}><Ionicons name="person" size={18} color={colors.warning} /></View>
          <View style={styles.userInfo}><Text style={[styles.userName, { color: colors.textPrimary }]}>{r.username}</Text><Text style={[styles.userLevel, { color: colors.textMuted }]}>Level {r.level}</Text></View>
          <View style={styles.actionBtns}>
            <Pressable onPress={() => { friendService.acceptRequest(r.id); setPending(p => p.filter(x => x.id !== r.id)); }} style={[styles.actBtn, { backgroundColor: colors.success }]}><Ionicons name="checkmark" size={16} color="#fff" /></Pressable>
            <Pressable onPress={() => { friendService.rejectRequest(r.id); setPending(p => p.filter(x => x.id !== r.id)); }} style={[styles.actBtn, { backgroundColor: colors.danger }]}><Ionicons name="close" size={16} color="#fff" /></Pressable>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 }, content: { paddingHorizontal: 18, paddingTop: 56, paddingBottom: 28 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  backBtn: { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 20, fontWeight: '800' },
  searchWrap: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 14, paddingHorizontal: 14, height: 46, gap: 10, marginBottom: 14 },
  searchInput: { flex: 1, fontSize: 14, fontWeight: '500' },
  section: { borderWidth: 1, borderRadius: 18, padding: 14, marginBottom: 14 },
  sectionTitle: { fontSize: 14, fontWeight: '800', marginBottom: 10 },
  userRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8 },
  avatar: { width: 42, height: 42, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  userInfo: { flex: 1 }, userName: { fontSize: 15, fontWeight: '800', marginBottom: 2 }, userLevel: { fontSize: 12, fontWeight: '600' },
  addBtn: { width: 32, height: 32, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  tabRow: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  tabPill: { flex: 1, paddingVertical: 10, borderRadius: 12, borderWidth: 1, alignItems: 'center' },
  tabText: { fontSize: 13, fontWeight: '700' },
  card: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 16, padding: 12, marginBottom: 8 },
  dot: { width: 10, height: 10, borderRadius: 999 },
  actionBtns: { flexDirection: 'row', gap: 6 },
  actBtn: { width: 32, height: 32, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
});
