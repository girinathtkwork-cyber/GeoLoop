import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { useTheme } from '../../context/ThemeContext';

export default function TerritoryResultScreen() {
  const router = useRouter();
  const { colors } = useTheme();

  // Mock data — will come from navigation params when backend is wired
  const result = {
    name: 'Central Park Loop',
    area: 5200,
    xpEarned: 260,
    isNew: true,
    conflicts: [],
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.blob1} />

      <View style={styles.center}>
        {/* Success icon */}
        <View style={[styles.iconCircle, { backgroundColor: colors.greenCard }]}>
          <Ionicons name="checkmark-circle" size={56} color={colors.success} />
        </View>

        <Text style={[styles.title, { color: colors.textPrimary }]}>Territory Captured!</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Your loop has been validated and claimed.
        </Text>

        {/* Stats card */}
        <View style={[styles.statsCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.statRow}>
            <View style={styles.stat}>
              <Text style={[styles.statLabel, { color: colors.textMuted }]}>AREA</Text>
              <Text style={[styles.statValue, { color: colors.textPrimary }]}>{result.area.toLocaleString()} m²</Text>
            </View>
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
            <View style={styles.stat}>
              <Text style={[styles.statLabel, { color: colors.textMuted }]}>XP EARNED</Text>
              <Text style={[styles.statValue, { color: colors.accent }]}>+{result.xpEarned}</Text>
            </View>
          </View>
        </View>

        {/* Territory name */}
        <View style={[styles.nameCard, { backgroundColor: colors.yellowCard }]}>
          <Ionicons name="flag" size={18} color={colors.warning} />
          <Text style={[styles.nameText, { color: colors.textPrimary }]}>{result.name}</Text>
        </View>

        {result.conflicts.length > 0 && (
          <View style={[styles.conflictBanner, { backgroundColor: colors.pinkCard }]}>
            <Ionicons name="alert-circle" size={16} color={colors.danger} />
            <Text style={[styles.conflictText, { color: colors.danger }]}>
              {result.conflicts.length} territory conflict(s) detected
            </Text>
          </View>
        )}
      </View>

      {/* Actions */}
      <View style={styles.actions}>
        <Pressable
          onPress={() => router.replace('/(tabs)/LiveTrackingScreen')}
          style={({ pressed }) => [styles.primaryBtn, { backgroundColor: colors.accent, opacity: pressed ? 0.9 : 1 }]}
        >
          <Ionicons name="map" size={18} color="#fff" />
          <Text style={styles.primaryText}>View on Map</Text>
        </Pressable>
        <Pressable
          onPress={() => router.replace('/(tabs)/DashboardScreen')}
          style={({ pressed }) => [styles.secondaryBtn, { borderColor: colors.border, backgroundColor: colors.surface, opacity: pressed ? 0.9 : 1 }]}
        >
          <Text style={[styles.secondaryText, { color: colors.textPrimary }]}>Back to Dashboard</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24, paddingTop: 80 },
  blob1: { position: 'absolute', top: -60, right: -60, width: 200, height: 200, borderRadius: 999, backgroundColor: '#dcfce7', opacity: 0.4 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  iconCircle: { width: 100, height: 100, borderRadius: 30, alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  title: { fontSize: 26, fontWeight: '900', marginBottom: 8 },
  subtitle: { fontSize: 14, fontWeight: '500', textAlign: 'center', marginBottom: 24 },
  statsCard: { borderWidth: 1, borderRadius: 20, padding: 20, width: '100%', marginBottom: 14 },
  statRow: { flexDirection: 'row', alignItems: 'center' },
  stat: { flex: 1, alignItems: 'center' },
  statLabel: { fontSize: 10, fontWeight: '700', letterSpacing: 0.8, marginBottom: 4 },
  statValue: { fontSize: 22, fontWeight: '900' },
  divider: { width: 1, height: 40 },
  nameCard: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 18, paddingVertical: 12, borderRadius: 14, marginBottom: 14 },
  nameText: { fontSize: 15, fontWeight: '800' },
  conflictBanner: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12 },
  conflictText: { fontSize: 13, fontWeight: '700' },
  actions: { marginBottom: 40, gap: 10 },
  primaryBtn: { flexDirection: 'row', height: 54, borderRadius: 18, alignItems: 'center', justifyContent: 'center', gap: 8 },
  primaryText: { color: '#fff', fontSize: 16, fontWeight: '800' },
  secondaryBtn: { height: 50, borderRadius: 16, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  secondaryText: { fontSize: 15, fontWeight: '700' },
});
