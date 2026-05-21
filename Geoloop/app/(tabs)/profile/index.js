import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';

import { achievements, profileStats as fallbackStats } from '../../../data/appData';
import { useTheme } from '../../../context/ThemeContext';
import { useAuth } from '../../../context/AuthContext';
import { useToast } from '../../../context/ToastContext';
import * as api from '../../../lib/api';
import { canUploadProfileImages, uploadProfileImage } from '../../../lib/profileStorage';

function formatJoinedDate(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

const AVATAR_PRESETS = [
  { id: 'rocket', icon: 'rocket', color: '#c0092e', bg: '#ffe5eb' },
  { id: 'trail', icon: 'navigate', color: '#1fb7a6', bg: '#dcfbf6' },
  { id: 'star', icon: 'sparkles', color: '#7c5cff', bg: '#ece7ff' },
  { id: 'sun', icon: 'sunny', color: '#f0a500', bg: '#fff4d5' },
];

const STAT_META = {
  Missions: { icon: 'locate', bg: '#ffe1e9', color: '#c0092e' },
  Travelled: { icon: 'trail-sign', bg: '#def8f5', color: '#159e94' },
  Energy: { icon: 'flash', bg: '#fff3d8', color: '#e9a300' },
  Rank: { icon: 'trophy', bg: '#eee8ff', color: '#6652d9' },
  Cities: { icon: 'business', bg: '#def8f5', color: '#159e94' },
  Rating: { icon: 'star', bg: '#fff3d8', color: '#e9a300' },
};

export default function PlayerProfileScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { user } = useAuth();
  const toast = useToast();

  const [profile, setProfile] = useState(null);
  const [stats, setStats] = useState(null);
  const [editVisible, setEditVisible] = useState(false);
  const [saving, setSaving] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [pendingAvatar, setPendingAvatar] = useState(null);
  const [draft, setDraft] = useState({
    username: '',
    email: '',
    avatar_url: '',
    avatar_preset: 'rocket',
    bio: '',
  });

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
    } catch (_e) {
      toast.warning('Profile data unavailable - showing cached stats');
    }
  }

  const username = profile?.username || user?.user_metadata?.username || 'Explorer';
  const email = profile?.email || user?.email || '';
  const level = profile?.level ?? 1;
  const xp = profile?.xp ?? 0;
  const xpGoal = Math.max(500, level * 500);
  const xpProgress = Math.min(xp / xpGoal, 1);
  const xpToNext = Math.max(xpGoal - xp, 0);
  const loopPoints = stats?.loop_points ?? 0;
  const avatarUrl = profile?.avatar_url || '';
  const avatarPreset = profile?.avatar_preset || 'rocket';
  const bio = profile?.bio ?? '';
  const createdAt = profile?.created_at ?? null;
  const selectedAvatar = AVATAR_PRESETS.find((item) => item.id === avatarPreset) || AVATAR_PRESETS[0];
  const draftSelectedAvatar = AVATAR_PRESETS.find((item) => item.id === draft.avatar_preset) || AVATAR_PRESETS[0];

  const profileStats = stats
    ? [
        { id: 'p1', label: 'Missions', value: String(stats.missions_completed ?? 0) },
        { id: 'p2', label: 'Travelled', value: `${stats.distance_travelled ?? 0} km` },
        { id: 'p3', label: 'Energy', value: String(stats.energy ?? 0) },
        { id: 'p4', label: 'Rank', value: stats.global_rank ? `#${stats.global_rank}` : '-' },
      ]
    : fallbackStats;

  const achievementCards = useMemo(() => (
    achievements.map((achievement, index) => {
      const progress = index === 0
        ? Math.min((stats?.missions_completed ?? 0) / 1, 1)
        : index === 1
          ? Math.min((stats?.distance_travelled ?? 0) / 10, 1)
          : Math.min((stats?.energy ?? 0) / 200, 1);

      return {
        ...achievement,
        icon: index === 0 ? 'sunny' : index === 1 ? 'location' : 'flame',
        color: index === 0 ? '#f0a500' : index === 1 ? '#159e94' : '#6d5ce7',
        bg: index === 0 ? '#fff1c9' : index === 1 ? '#ddf9f4' : '#eee8ff',
        progress,
      };
    })
  ), [stats]);

  function openEditor() {
    setDraft({
      username,
      email,
      avatar_url: avatarUrl,
      avatar_preset: avatarPreset,
      bio,
    });
    setAvatarFailed(false);
    setPendingAvatar(null);
    setEditVisible(true);
  }

  async function handleChooseAvatar() {
    try {
      if (!canUploadProfileImages()) {
        toast.warning('Image upload is not configured. Pick one of the preset avatars instead.');
        return;
      }

      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        toast.warning('Photo library permission is needed to update your avatar.');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.85,
        base64: true,
      });

      if (result.canceled || !result.assets?.[0]) return;

      const asset = result.assets[0];
      setPendingAvatar(asset);
      setDraft((current) => ({
        ...current,
        avatar_url: asset.uri,
      }));
    } catch (e) {
      toast.error(e.message || 'Could not choose profile image');
    }
  }

  async function handleSaveProfile() {
    const cleanUsername = draft.username.trim() || username;
    const cleanBio = (draft.bio ?? '').trim();
    let nextAvatarUrl = draft.avatar_url.trim();

    setSaving(true);
    try {
      if (pendingAvatar) {
        nextAvatarUrl = await uploadProfileImage(user.id, pendingAvatar);
      }

      const updated = await api.updateProfile(user.id, {
        username: cleanUsername,
        avatar_url: nextAvatarUrl || null,
        bio: cleanBio,
      });

      setProfile((current) => ({
        ...current,
        ...updated,
        username: updated?.username ?? cleanUsername,
        email: updated?.email ?? email,
        avatar_url: updated?.avatar_url ?? nextAvatarUrl,
        avatar_preset: updated?.avatar_preset ?? draft.avatar_preset,
        bio: updated?.bio ?? cleanBio,
      }));
      setAvatarFailed(false);
      setPendingAvatar(null);
      setEditVisible(false);
      toast.success('Profile updated');
    } catch (e) {
      toast.error(e.message || 'Failed to save profile');
    } finally {
      setSaving(false);
    }
  }

  function renderAvatar(size = 104, editable = false) {
    const radius = size / 2;
    const showImage = Boolean(avatarUrl) && !avatarFailed;

    return (
      <Pressable
        onPress={openEditor}
        style={[
          styles.avatar,
          {
            width: size,
            height: size,
            borderRadius: radius,
            backgroundColor: selectedAvatar.bg,
            borderColor: colors.accent,
          },
        ]}
      >
        {showImage ? (
          <Image
            source={{ uri: avatarUrl }}
            style={{ width: size - 10, height: size - 10, borderRadius: radius }}
            onError={() => setAvatarFailed(true)}
          />
        ) : (
          <Ionicons name={selectedAvatar.icon} size={size * 0.42} color={selectedAvatar.color} />
        )}
        {editable && (
          <View style={[styles.avatarEditBadge, { backgroundColor: colors.surface }]}>
            <Ionicons name="pencil" size={18} color={colors.textPrimary} />
          </View>
        )}
      </Pressable>
    );
  }

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <View style={styles.bgGlowOne} />
      <View style={styles.bgGlowTwo} />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerRow}>
          <View style={styles.headerLeft}>
            <View style={[styles.logoMark, { backgroundColor: colors.accent }]}>
              <Ionicons name="flame" size={18} color="#fff" />
            </View>
            <Text style={[styles.brand, { color: colors.accent }]}>GeoLoop</Text>
          </View>
          <Pressable
            onPress={() => router.push('/(tabs)/profile/settings')}
            style={({ pressed }) => [
              styles.settingsBtn,
              { backgroundColor: colors.surface, opacity: pressed ? 0.82 : 1 },
            ]}
          >
            <Ionicons name="settings-outline" size={21} color={colors.textPrimary} />
          </Pressable>
        </View>

        <View style={[styles.heroCard, styles.softShadow, { backgroundColor: colors.surface, borderColor: '#ffffff' }]}>
          <View style={styles.illustrationLayer} pointerEvents="none">
            <View style={styles.cloudOne} />
            <View style={styles.cloudTwo} />
            <View style={styles.rocketTrail} />
            <Ionicons name="rocket" size={66} color="#f28ba1" style={styles.heroRocket} />
            <View style={styles.mountainBack} />
            <View style={styles.mountainFront} />
          </View>

          <View style={styles.heroMain}>
            {renderAvatar(112, true)}

            <View style={styles.heroInfo}>
              <Text style={[styles.name, { color: colors.textPrimary }]} numberOfLines={1}>{username}</Text>
              <Text style={[styles.role, { color: colors.accent }]}>Level {level} Explorer</Text>
              {!!email && <Text style={[styles.emailText, { color: colors.textSecondary }]} numberOfLines={1}>{email}</Text>}

              <View style={styles.xpRow}>
                <View style={[styles.levelBadge, { borderColor: colors.accent }]}>
                  <Text style={[styles.levelBadgeText, { color: colors.accent }]}>{level}</Text>
                </View>
                <View style={styles.xpBlock}>
                  <Text style={[styles.xpValue, { color: colors.textSecondary }]}>{xp} / {xpGoal} XP</Text>
                  <View style={styles.progressTrack}>
                    <View style={[styles.progressFill, { backgroundColor: colors.accent, width: `${xpProgress * 100}%` }]} />
                  </View>
                  <Text style={[styles.xpHint, { color: colors.textSecondary }]}>{xpToNext} XP to next level</Text>
                </View>
              </View>
            </View>
          </View>

          <View style={styles.pillRow}>
            <View style={[styles.pointsPill, styles.softInset]}>
              <Ionicons name="star" size={18} color="#1a0a12" />
              <Text style={styles.pointsText}>{loopPoints.toLocaleString()} Loop Points</Text>
            </View>
            <View style={[styles.rankPill, styles.softInset]}>
              <Ionicons name="globe-outline" size={18} color="#063d40" />
              <Text style={styles.rankText}>Top 5% Globally</Text>
            </View>
          </View>
        </View>

        <View style={[styles.sectionCard, styles.softShadow, { backgroundColor: colors.surface }]}>
          <View style={styles.sectionTitleRow}>
            <Ionicons name="person-circle-outline" size={20} color={colors.accent} />
            <Text style={[styles.sectionHeader, { color: colors.textPrimary }]}>About</Text>
          </View>
          <Text style={[styles.bioText, { color: bio ? colors.textPrimary : colors.textMuted }]}>
            {bio || 'Tell other explorers about yourself'}
          </Text>
          {createdAt ? (
            <View style={styles.joinedRow}>
              <Ionicons name="calendar-outline" size={16} color={colors.textSecondary} />
              <Text style={[styles.joinedText, { color: colors.textSecondary }]}>
                Joined {formatJoinedDate(createdAt)}
              </Text>
            </View>
          ) : null}
        </View>

        <View style={[styles.sectionCard, styles.softShadow, { backgroundColor: colors.surface }]}>
          <View style={styles.sectionTitleRow}>
            <Ionicons name="bar-chart" size={20} color={colors.accent} />
            <Text style={[styles.sectionHeader, { color: colors.textPrimary }]}>Explorer Stats</Text>
          </View>
          <View style={styles.statsGrid}>
            {profileStats.map((stat) => {
              const meta = STAT_META[stat.label] || STAT_META.Missions;

              return (
                <View key={stat.id} style={[styles.statCell, { backgroundColor: '#fffdfd', borderColor: colors.border }]}>
                  <View style={[styles.statIcon, { backgroundColor: meta.bg }]}>
                    <Ionicons name={meta.icon} size={25} color={meta.color} />
                  </View>
                  <View style={styles.statTextBlock}>
                    <Text style={[styles.statValue, { color: colors.accent }]} numberOfLines={1}>{stat.value}</Text>
                    <Text style={[styles.statLabel, { color: colors.textSecondary }]} numberOfLines={1}>{stat.label}</Text>
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        <View style={[styles.achieveSection, styles.softShadow, { backgroundColor: colors.surface }]}>
          <View style={styles.achieveHeader}>
            <View style={styles.sectionTitleRow}>
              <Ionicons name="trophy" size={20} color="#e9a300" />
              <Text style={[styles.sectionHeader, { color: colors.textPrimary }]}>Achievements</Text>
            </View>
            <Text style={[styles.viewAll, { color: colors.accent }]}>View all</Text>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.achievementScroller}>
            {achievementCards.map((achievement) => (
              <View
                key={achievement.id}
                style={[styles.achieveCard, { backgroundColor: '#fffdfd', borderColor: colors.border }]}
              >
                <View style={[styles.achieveIcon, { backgroundColor: achievement.bg }]}>
                  <Ionicons name={achievement.icon} size={28} color={achievement.color} />
                </View>
                <Text style={[styles.achieveTitle, { color: colors.textPrimary }]} numberOfLines={1}>
                  {achievement.title}
                </Text>
                <Text style={[styles.achieveDetail, { color: colors.textSecondary }]} numberOfLines={2}>
                  {achievement.detail}
                </Text>
                <View style={styles.achievementProgress}>
                  <View style={[styles.achievementProgressFill, { backgroundColor: achievement.color, width: `${achievement.progress * 100}%` }]} />
                </View>
              </View>
            ))}
          </ScrollView>
        </View>

      </ScrollView>

      <Modal visible={editVisible} transparent animationType="fade" onRequestClose={() => setEditVisible(false)}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.modalOverlay}
        >
          <Pressable style={styles.modalBackdrop} onPress={() => setEditVisible(false)} />
          <View style={[styles.modalCard, { backgroundColor: colors.surface }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.textPrimary }]}>Edit Profile</Text>
              <Pressable onPress={() => setEditVisible(false)} style={[styles.closeBtn, { backgroundColor: colors.surfaceElevated }]}>
                <Ionicons name="close" size={20} color={colors.textPrimary} />
              </Pressable>
            </View>

            <View style={styles.modalAvatarWrap}>
              <Pressable onPress={handleChooseAvatar} style={styles.modalAvatarButton}>
                {draft.avatar_url ? (
                  <Image source={{ uri: draft.avatar_url }} style={styles.modalAvatarImage} />
                ) : (
                  <View style={[styles.modalAvatarFallback, { backgroundColor: draftSelectedAvatar.bg }]}>
                    <Ionicons name={draftSelectedAvatar.icon} size={42} color={draftSelectedAvatar.color} />
                  </View>
                )}
                <View style={[styles.modalAvatarEdit, { backgroundColor: colors.accent }]}>
                  <Ionicons name="camera" size={15} color="#fff" />
                </View>
              </Pressable>
              <Pressable onPress={handleChooseAvatar} style={styles.changePhotoBtn}>
                <Ionicons name="image-outline" size={15} color={colors.accent} />
                <Text style={[styles.changePhotoText, { color: colors.accent }]}>Choose image</Text>
              </Pressable>
            </View>

            <Text style={[styles.inputLabel, { color: colors.textPrimary }]}>Username</Text>
            <TextInput
              value={draft.username}
              onChangeText={(value) => setDraft((current) => ({ ...current, username: value }))}
              placeholder="Explorer name"
              placeholderTextColor={colors.textMuted}
              style={[styles.input, { borderColor: colors.border, color: colors.textPrimary }]}
              autoCapitalize="none"
            />

            <Text style={[styles.inputLabel, { color: colors.textPrimary }]}>Email</Text>
            <TextInput
              value={draft.email}
              editable={false}
              placeholder="Email"
              placeholderTextColor={colors.textMuted}
              style={[styles.input, styles.readOnlyInput, { borderColor: colors.border, color: colors.textSecondary }]}
            />

            <Text style={[styles.inputLabel, { color: colors.textPrimary }]}>Bio</Text>
            <TextInput
              value={draft.bio}
              onChangeText={(value) => setDraft((current) => ({ ...current, bio: value }))}
              placeholder="Tell other explorers about yourself"
              placeholderTextColor={colors.textMuted}
              style={[styles.input, styles.bioInput, { borderColor: colors.border, color: colors.textPrimary }]}
              multiline
              numberOfLines={3}
              maxLength={200}
              textAlignVertical="top"
            />

            <View style={styles.avatarPresetRow}>
              {AVATAR_PRESETS.map((preset) => {
                const selected = draft.avatar_preset === preset.id;
                return (
                  <Pressable
                    key={preset.id}
                    onPress={() => setDraft((current) => ({ ...current, avatar_preset: preset.id, avatar_url: '' }))}
                    style={[
                      styles.avatarPreset,
                      { backgroundColor: preset.bg, borderColor: selected ? colors.accent : 'transparent' },
                    ]}
                  >
                    <Ionicons name={preset.icon} size={22} color={preset.color} />
                  </Pressable>
                );
              })}
            </View>

            <Pressable
              onPress={handleSaveProfile}
              disabled={saving}
              style={({ pressed }) => [
                styles.saveBtn,
                { backgroundColor: colors.accent, opacity: pressed || saving ? 0.86 : 1 },
              ]}
            >
              {saving ? <ActivityIndicator color="#fff" /> : <Text style={styles.saveText}>Save Changes</Text>}
            </Pressable>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    overflow: 'hidden',
  },
  bgGlowOne: {
    position: 'absolute',
    top: -70,
    left: -70,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(255, 225, 232, 0.9)',
  },
  bgGlowTwo: {
    position: 'absolute',
    top: 130,
    right: -95,
    width: 230,
    height: 230,
    borderRadius: 115,
    backgroundColor: 'rgba(214, 250, 246, 0.75)',
  },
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
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 22,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logoMark: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#c0092e',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.18,
    shadowRadius: 18,
    elevation: 6,
  },
  brand: {
    fontSize: 30,
    fontWeight: '900',
    fontStyle: 'italic',
  },
  settingsBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#b42850',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 14,
    elevation: 4,
  },
  softShadow: {
    shadowColor: '#b42850',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.12,
    shadowRadius: 22,
    elevation: 6,
  },
  softInset: {
    shadowColor: '#331822',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  heroCard: {
    borderRadius: 34,
    borderWidth: 1,
    padding: 18,
    marginBottom: 22,
    overflow: 'hidden',
  },
  illustrationLayer: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.92,
  },
  heroRocket: {
    position: 'absolute',
    right: 36,
    top: 42,
    transform: [{ rotate: '6deg' }],
  },
  rocketTrail: {
    position: 'absolute',
    right: 56,
    top: 105,
    width: 20,
    height: 80,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 205, 214, 0.55)',
  },
  cloudOne: {
    position: 'absolute',
    right: 90,
    top: 72,
    width: 84,
    height: 28,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 245, 247, 0.95)',
  },
  cloudTwo: {
    position: 'absolute',
    right: 18,
    top: 116,
    width: 76,
    height: 22,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 245, 247, 0.86)',
  },
  mountainBack: {
    position: 'absolute',
    right: -40,
    bottom: 78,
    width: 220,
    height: 92,
    borderTopLeftRadius: 120,
    borderTopRightRadius: 90,
    backgroundColor: 'rgba(255, 205, 216, 0.75)',
    transform: [{ rotate: '-8deg' }],
  },
  mountainFront: {
    position: 'absolute',
    right: -58,
    bottom: 60,
    width: 240,
    height: 86,
    borderTopLeftRadius: 110,
    borderTopRightRadius: 90,
    backgroundColor: 'rgba(220, 32, 72, 0.18)',
    transform: [{ rotate: '-4deg' }],
  },
  heroMain: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
  },
  avatar: {
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  avatarEditBadge: {
    position: 'absolute',
    right: -3,
    bottom: 6,
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 5,
  },
  heroInfo: {
    flex: 1,
    minWidth: 0,
    paddingRight: 4,
  },
  name: {
    fontSize: 32,
    fontWeight: '900',
    marginBottom: 4,
  },
  role: {
    fontSize: 16,
    fontWeight: '900',
    marginBottom: 6,
  },
  emailText: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 17,
    marginBottom: 14,
    maxWidth: 210,
  },
  xpRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  levelBadge: {
    width: 42,
    height: 42,
    borderRadius: 14,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.88)',
  },
  levelBadgeText: {
    fontSize: 16,
    fontWeight: '900',
  },
  xpBlock: {
    flex: 1,
  },
  xpValue: {
    fontSize: 15,
    fontWeight: '900',
    marginBottom: 7,
  },
  progressTrack: {
    height: 10,
    borderRadius: 999,
    backgroundColor: '#f4dfe4',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
  },
  xpHint: {
    fontSize: 12,
    fontWeight: '700',
    marginTop: 7,
  },
  pillRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 22,
  },
  pointsPill: {
    flex: 1,
    height: 54,
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: '#fff2cc',
  },
  pointsText: {
    color: '#1a0a12',
    fontSize: 14,
    fontWeight: '900',
  },
  rankPill: {
    flex: 1,
    height: 54,
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: '#dff9f7',
  },
  rankText: {
    color: '#063d40',
    fontSize: 14,
    fontWeight: '900',
  },
  sectionCard: {
    borderRadius: 28,
    padding: 18,
    marginBottom: 20,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  sectionHeader: {
    fontSize: 20,
    fontWeight: '900',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 18,
  },
  statCell: {
    width: '47.8%',
    minHeight: 88,
    borderRadius: 22,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    gap: 12,
  },
  statIcon: {
    width: 54,
    height: 54,
    borderRadius: 27,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statTextBlock: {
    flex: 1,
    minWidth: 0,
  },
  statValue: {
    fontSize: 22,
    fontWeight: '900',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  achieveSection: {
    borderRadius: 28,
    paddingVertical: 18,
    marginBottom: 20,
  },
  achieveHeader: {
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  viewAll: {
    fontSize: 14,
    fontWeight: '900',
  },
  achievementScroller: {
    paddingHorizontal: 18,
    gap: 14,
  },
  achieveCard: {
    width: 160,
    minHeight: 176,
    borderRadius: 24,
    borderWidth: 1,
    padding: 14,
  },
  achieveIcon: {
    width: 62,
    height: 62,
    borderRadius: 31,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  achieveTitle: {
    fontSize: 15,
    fontWeight: '900',
    marginBottom: 6,
  },
  achieveDetail: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 17,
    minHeight: 34,
  },
  achievementProgress: {
    height: 8,
    borderRadius: 999,
    backgroundColor: '#f1e5e9',
    marginTop: 14,
    overflow: 'hidden',
  },
  achievementProgressFill: {
    height: '100%',
    borderRadius: 999,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalBackdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(26, 10, 18, 0.36)',
  },
  modalCard: {
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -10 },
    shadowOpacity: 0.14,
    shadowRadius: 24,
    elevation: 12,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '900',
  },
  closeBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalAvatarWrap: {
    alignItems: 'center',
    marginBottom: 16,
  },
  modalAvatarButton: {
    position: 'relative',
    marginBottom: 10,
  },
  modalAvatarImage: {
    width: 92,
    height: 92,
    borderRadius: 46,
  },
  modalAvatarFallback: {
    width: 92,
    height: 92,
    borderRadius: 46,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalAvatarEdit: {
    position: 'absolute',
    right: 0,
    bottom: 2,
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  changePhotoBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  changePhotoText: {
    fontSize: 12,
    fontWeight: '900',
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '900',
    marginBottom: 8,
  },
  input: {
    minHeight: 50,
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 14,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 14,
    backgroundColor: '#fffdfd',
  },
  readOnlyInput: {
    backgroundColor: '#f8f1f3',
  },
  bioInput: {
    minHeight: 84,
    paddingTop: 12,
    paddingBottom: 12,
  },
  bioText: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 20,
  },
  joinedRow: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  joinedText: {
    fontSize: 13,
  },
  avatarPresetRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 18,
  },
  avatarPreset: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveBtn: {
    height: 54,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '900',
  },
});
