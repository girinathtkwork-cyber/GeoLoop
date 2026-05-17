import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { useTheme } from '../../../context/ThemeContext';
import { useAuth } from '../../../context/AuthContext';
import { useToast } from '../../../context/ToastContext';
import * as api from '../../../lib/api';

export default function EditProfileScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { user } = useAuth();
  const toast = useToast();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.id) loadProfile();
  }, [user?.id]);

  async function loadProfile() {
    try {
      const profile = await api.getProfile(user.id);
      setUsername(profile.username || '');
      setEmail(profile.email || '');
    } catch (e) {
      // Fallback to auth context data
      setUsername(user?.user_metadata?.username || '');
      setEmail(user?.email || '');
    } finally {
      setLoading(false);
    }
  }

  async function handleSave() {
    setSaving(true);
    try {
      await api.updateProfile(user.id, { username, email });
      toast.success('Profile updated');
      router.back();
    } catch (e) {
      toast.error(e.message || 'Failed to save profile');
    } finally {
      setSaving(false);
    }
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
      <View style={styles.headerRow}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}><Ionicons name="arrow-back" size={22} color={colors.textPrimary} /></Pressable>
        <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>Edit Profile</Text>
        <View style={{ width: 38 }} />
      </View>

      {/* Avatar */}
      <View style={styles.avatarSection}>
        <View style={[styles.avatar, { backgroundColor: colors.accent }]}>
          <Ionicons name="rocket" size={36} color="#fff" />
        </View>
        <Pressable style={[styles.changeAvatarBtn, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Ionicons name="camera-outline" size={14} color={colors.accent} />
          <Text style={[styles.changeAvatarText, { color: colors.accent }]}>Change</Text>
        </Pressable>
      </View>

      {/* Fields */}
      <Text style={[styles.label, { color: colors.textPrimary }]}>Username</Text>
      <View style={[styles.inputWrap, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Ionicons name="at" size={18} color={colors.textMuted} style={styles.icon} />
        <TextInput value={username} onChangeText={setUsername} style={[styles.input, { color: colors.textPrimary }]} autoCapitalize="none" />
      </View>

      <Text style={[styles.label, { color: colors.textPrimary }]}>Email</Text>
      <View style={[styles.inputWrap, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Ionicons name="mail-outline" size={18} color={colors.textMuted} style={styles.icon} />
        <TextInput value={email} onChangeText={setEmail} style={[styles.input, { color: colors.textPrimary }]} keyboardType="email-address" autoCapitalize="none" />
      </View>

      {/* Info cards */}
      <View style={[styles.infoCard, { backgroundColor: colors.yellowCard }]}>
        <Ionicons name="information-circle" size={16} color={colors.warning} />
        <Text style={[styles.infoText, { color: colors.textSecondary }]}>Username changes are limited to once per 30 days.</Text>
      </View>

      {/* Save */}
      <Pressable onPress={handleSave} disabled={saving} style={({ pressed }) => [styles.saveBtn, { backgroundColor: colors.accent, opacity: pressed ? 0.9 : 1 }]}>
        {saving ? <ActivityIndicator color="#fff" /> : <Text style={styles.saveText}>Save Changes</Text>}
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 }, content: { paddingHorizontal: 18, paddingTop: 56, paddingBottom: 28 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  backBtn: { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 20, fontWeight: '800' },
  avatarSection: { alignItems: 'center', marginBottom: 28 },
  avatar: { width: 80, height: 80, borderRadius: 22, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  changeAvatarBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10, borderWidth: 1 },
  changeAvatarText: { fontSize: 12, fontWeight: '700' },
  label: { fontSize: 13, fontWeight: '700', marginBottom: 6 },
  inputWrap: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 14, height: 50, paddingHorizontal: 14, marginBottom: 16 },
  icon: { marginRight: 10 },
  input: { flex: 1, fontSize: 15, fontWeight: '500' },
  infoCard: { flexDirection: 'row', alignItems: 'center', gap: 10, borderRadius: 14, padding: 14, marginBottom: 20 },
  infoText: { flex: 1, fontSize: 13, fontWeight: '500', lineHeight: 18 },
  saveBtn: { height: 54, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  saveText: { color: '#fff', fontSize: 16, fontWeight: '800' },
});
