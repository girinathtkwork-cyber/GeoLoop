import React, { useState } from 'react';
import { ActivityIndicator, Modal, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { useAuth } from '../../../context/AuthContext';
import { useTheme } from '../../../context/ThemeContext';
import { useToast } from '../../../context/ToastContext';

function SettingRow({ title, detail, right, colors, icon, iconColor, iconBg }) {
  return (
    <View style={[styles.rowSurface, { backgroundColor: colors.card }]}>
      <View style={styles.settingRow}>
        {icon && (
          <View style={[styles.settingIcon, { backgroundColor: iconBg }]}>
            <Ionicons name={icon} size={16} color={iconColor} />
          </View>
        )}
        <View style={styles.settingTextWrap}>
          <Text style={[styles.settingTitle, { color: colors.textPrimary }]}>{title}</Text>
          {!!detail && <Text style={[styles.settingDetail, { color: colors.textSecondary }]}>{detail}</Text>}
        </View>
        {right}
      </View>
    </View>
  );
}

export default function SettingsScreen() {
  const router = useRouter();
  const { isDarkMode, toggleTheme, colors } = useTheme();
  const { logout } = useAuth();
  const toast = useToast();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [isLogoutModalVisible, setIsLogoutModalVisible] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  async function handleLogoutConfirm() {
    if (isLoggingOut) return;
    setIsLoggingOut(true);
    try {
      await logout();
      setIsLogoutModalVisible(false);
      toast.info('Signed out — see you soon');
      router.replace('/(auth)/SigninScreen');
    } finally {
      setIsLoggingOut(false);
    }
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
        <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>Settings</Text>
        <View style={{ width: 38 }} />
      </View>

      <View style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>🎨  Appearance</Text>
        <SettingRow
          title="Dark Mode"
          detail="Switch between light and dark themes"
          colors={colors}
          icon="moon-outline"
          iconColor={colors.accent}
          iconBg={colors.accentSoft}
          right={
            <Switch
              value={isDarkMode}
              onValueChange={toggleTheme}
              thumbColor={isDarkMode ? colors.aqua : '#f4f3f4'}
              trackColor={{ false: '#d6d6d6', true: colors.aquaSoft }}
            />
          }
        />
      </View>

      <View style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>👤  Account</Text>
        <SettingRow
          title="Sync Status"
          detail="Last synced 2 minutes ago"
          colors={colors}
          icon="cloud-done-outline"
          iconColor={colors.success}
          iconBg={colors.greenCard}
          right={
            <View style={[styles.pill, { backgroundColor: colors.greenCard }]}>
              <Text style={[styles.pillText, { color: colors.success }]}>Online</Text>
            </View>
          }
        />
        <SettingRow
          title="Mission Alerts"
          detail="Push notifications for new missions"
          colors={colors}
          icon="notifications-outline"
          iconColor={colors.aqua}
          iconBg={colors.aquaSoft}
          right={
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              thumbColor={notificationsEnabled ? colors.aqua : '#f4f3f4'}
              trackColor={{ false: '#d6d6d6', true: colors.aquaSoft }}
            />
          }
        />
      </View>

      <View style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>📦  Data & Privacy</Text>
        <SettingRow
          title="Clear Cache"
          detail="Remove locally stored data"
          colors={colors}
          icon="trash-outline"
          iconColor={colors.warning}
          iconBg={colors.warningSoft}
          right={<Ionicons name="chevron-forward" size={18} color={colors.textMuted} />}
        />
      </View>

      <Pressable
        onPress={() => router.back()}
        style={({ pressed }) => [styles.doneButton, { backgroundColor: colors.accent, opacity: pressed ? 0.9 : 1 }]}
      >
        <Text style={styles.doneText}>Done</Text>
      </Pressable>

      <Pressable
        onPress={() => setIsLogoutModalVisible(true)}
        style={({ pressed }) => [styles.logoutButton, { borderColor: colors.danger, opacity: pressed ? 0.9 : 1 }]}
      >
        <Ionicons name="log-out-outline" size={18} color={colors.danger} />
        <Text style={[styles.logoutText, { color: colors.danger }]}>Log Out</Text>
      </Pressable>

      <Text style={[styles.versionText, { color: colors.textMuted }]}>SYSTEM V2.4.0 • GEOLOOP EXPEDITIONS</Text>

      <Modal
        transparent
        animationType="fade"
        visible={isLogoutModalVisible}
        onRequestClose={() => !isLoggingOut && setIsLogoutModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Text style={[styles.modalTitle, { color: colors.textPrimary }]}>Log Out?</Text>
            <Text style={[styles.modalMessage, { color: colors.textSecondary }]}>
              Are you sure you want to log out of GeoLoop?
            </Text>
            <View style={styles.modalActions}>
              <Pressable
                onPress={() => setIsLogoutModalVisible(false)}
                disabled={isLoggingOut}
                style={({ pressed }) => [
                  styles.modalButton,
                  styles.cancelButton,
                  { borderColor: colors.border, opacity: pressed ? 0.85 : 1 },
                ]}
              >
                <Text style={[styles.cancelButtonText, { color: colors.textPrimary }]}>Cancel</Text>
              </Pressable>

              <Pressable
                onPress={handleLogoutConfirm}
                disabled={isLoggingOut}
                style={({ pressed }) => [
                  styles.modalButton,
                  { backgroundColor: colors.danger, opacity: pressed || isLoggingOut ? 0.9 : 1 },
                ]}
              >
                {isLoggingOut ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.confirmButtonText}>Log Out</Text>
                )}
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: 18, paddingTop: 56, paddingBottom: 28 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  backBtn: { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 20, fontWeight: '800' },
  section: { borderWidth: 1, borderRadius: 20, padding: 16, marginBottom: 12 },
  sectionTitle: { fontSize: 16, fontWeight: '800', marginBottom: 12 },
  rowSurface: { borderRadius: 14, paddingVertical: 12, paddingHorizontal: 12, marginBottom: 8 },
  settingRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  settingIcon: { width: 32, height: 32, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  settingTextWrap: { flex: 1 },
  settingTitle: { fontSize: 14, fontWeight: '800', marginBottom: 2 },
  settingDetail: { fontSize: 12, lineHeight: 17, fontWeight: '500' },
  pill: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  pillText: { fontSize: 11, fontWeight: '800' },
  doneButton: { marginTop: 6, height: 54, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  doneText: { color: '#fff', fontSize: 16, fontWeight: '800' },
  logoutButton: {
    marginTop: 10,
    height: 50,
    borderRadius: 16,
    borderWidth: 1.5,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  logoutText: { fontSize: 15, fontWeight: '800' },
  versionText: { marginTop: 16, fontSize: 10, fontWeight: '600', letterSpacing: 1.2, textAlign: 'center' },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    paddingHorizontal: 22,
  },
  modalCard: {
    borderWidth: 1,
    borderRadius: 20,
    padding: 18,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 6,
  },
  modalMessage: {
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 20,
    marginBottom: 16,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 10,
  },
  modalButton: {
    flex: 1,
    height: 46,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButton: {
    borderWidth: 1,
    backgroundColor: 'transparent',
  },
  cancelButtonText: {
    fontSize: 14,
    fontWeight: '700',
  },
  confirmButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '800',
  },
});
