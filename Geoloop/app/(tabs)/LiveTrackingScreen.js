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

import { routeCheckpoints } from '../../data/appData';
import { useTheme } from '../../context/ThemeContext';

export default function LiveTrackingScreen() {
  const router = useRouter();
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.headerRow}>
          <View style={styles.headerLeft}>
            <View style={[styles.headerIcon, { backgroundColor: colors.warningSoft }]}>
              <Ionicons name="flash" size={16} color={colors.warning} />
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

        {/* Velocity & Distance cards */}
        <View style={styles.metricRow}>
          <View style={[styles.metricCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <View style={[styles.metricIcon, { backgroundColor: colors.warningSoft }]}>
              <Ionicons name="speedometer" size={18} color={colors.warning} />
            </View>
            <View>
              <Text style={[styles.metricLabel, { color: colors.textMuted }]}>VELOCITY</Text>
              <Text style={[styles.metricValue, { color: colors.accent }]}>12.4 km/h</Text>
            </View>
          </View>
          <View style={[styles.metricCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <View style={[styles.metricIcon, { backgroundColor: colors.aquaSoft }]}>
              <Ionicons name="trail-sign" size={18} color={colors.aqua} />
            </View>
            <View>
              <Text style={[styles.metricLabel, { color: colors.textMuted }]}>DISTANCE</Text>
              <Text style={[styles.metricValue, { color: colors.aqua }]}>3.2 km</Text>
            </View>
          </View>
        </View>

        {/* Map placeholder */}
        <View style={[styles.mapCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          {/* Simulated map content */}
          <View style={styles.mapContent}>
            {/* Grid lines */}
            {Array.from({ length: 8 }).map((_, i) => (
              <View
                key={`h${i}`}
                style={[
                  styles.mapGridLine,
                  {
                    backgroundColor: colors.border,
                    top: `${(i + 1) * 12}%`,
                    width: '100%',
                    height: 1,
                    opacity: 0.4,
                  },
                ]}
              />
            ))}
            {Array.from({ length: 6 }).map((_, i) => (
              <View
                key={`v${i}`}
                style={[
                  styles.mapGridLine,
                  {
                    backgroundColor: colors.border,
                    left: `${(i + 1) * 16}%`,
                    height: '100%',
                    width: 1,
                    opacity: 0.4,
                  },
                ]}
              />
            ))}

            {/* Route path */}
            <View style={[styles.routePath, { backgroundColor: colors.warning, opacity: 0.6 }]} />
            <View style={[styles.routePathCurve, { backgroundColor: colors.warning, opacity: 0.6 }]} />

            {/* Route dots */}
            <View style={[styles.routeDot, { backgroundColor: colors.aqua, top: '65%', left: '20%' }]} />
            <View style={[styles.routeDot, { backgroundColor: colors.accent, top: '40%', left: '50%' }]} />
            <View style={[styles.routeDot, { backgroundColor: colors.warning, top: '30%', left: '75%' }]} />

            {/* Dashed circle */}
            <View style={[styles.dashedCircle, { borderColor: colors.accent }]} />

            {/* Building blocks */}
            {Array.from({ length: 12 }).map((_, i) => (
              <View
                key={`b${i}`}
                style={[
                  styles.buildingBlock,
                  {
                    backgroundColor: colors.textMuted,
                    opacity: 0.12,
                    left: `${15 + (i % 4) * 20}%`,
                    top: `${20 + Math.floor(i / 4) * 25}%`,
                    width: 30 + Math.random() * 20,
                    height: 20 + Math.random() * 15,
                  },
                ]}
              />
            ))}
          </View>
        </View>

        {/* Main Loop Mission card */}
        <View style={[styles.missionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.missionHeader}>
            <View style={styles.missionLeft}>
              <Text style={[styles.missionTitle, { color: colors.textPrimary }]}>Main Loop Mission</Text>
              <Text style={[styles.missionSubtitle, { color: colors.accent, fontStyle: 'italic' }]}>
                Keep moving to earn Cargo{'\n'}Points!
              </Text>
            </View>
            <View style={[styles.xpBadge, { backgroundColor: colors.warning }]}>
              <Text style={styles.xpBadgeIcon}>⊕</Text>
              <Text style={styles.xpBadgeLabel}>XP</Text>
              <Text style={styles.xpBadgeValue}>+250</Text>
            </View>
          </View>
          <View style={[styles.progressTrack, { backgroundColor: colors.accentSoft }]}>
            <View style={[styles.progressFill, { backgroundColor: colors.accent, width: '65%' }]} />
          </View>
          <View style={styles.energyRow}>
            <Text style={[styles.energyLabel, { color: colors.accent }]}>Active Energy</Text>
            <Text style={[styles.energyValue, { color: colors.textSecondary }]}>65%</Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom action bar */}
      <View style={styles.bottomBar}>
        <Pressable
          onPress={() => router.push('/(tabs)/MissionsScreen')}
          style={({ pressed }) => [
            styles.pauseButton,
            {
              backgroundColor: colors.accent,
              opacity: pressed ? 0.9 : 1,
            },
          ]}
        >
          <View style={styles.pauseContent}>
            <View style={[styles.pauseIcon, { borderColor: 'rgba(255,255,255,0.4)' }]}>
              <Ionicons name="pause" size={16} color="#fff" />
            </View>
            <Text style={styles.pauseText}>PAUSE TRACKING</Text>
          </View>
        </Pressable>
        <Pressable
          onPress={() => {}}
          style={({ pressed }) => [
            styles.cameraButton,
            {
              backgroundColor: colors.aqua,
              opacity: pressed ? 0.9 : 1,
            },
          ]}
        >
          <Ionicons name="camera" size={22} color="#fff" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 18,
    paddingTop: 56,
    paddingBottom: 100,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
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
  metricRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 14,
  },
  metricCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    padding: 12,
    gap: 10,
  },
  metricIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metricLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
    marginBottom: 2,
  },
  metricValue: {
    fontSize: 16,
    fontWeight: '900',
  },
  mapCard: {
    borderRadius: 22,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: 14,
    height: 280,
  },
  mapContent: {
    flex: 1,
    position: 'relative',
  },
  mapGridLine: {
    position: 'absolute',
  },
  routePath: {
    position: 'absolute',
    width: '55%',
    height: 6,
    borderRadius: 999,
    left: '18%',
    top: '50%',
    transform: [{ rotate: '-20deg' }],
  },
  routePathCurve: {
    position: 'absolute',
    width: '30%',
    height: 6,
    borderRadius: 999,
    left: '45%',
    top: '35%',
    transform: [{ rotate: '25deg' }],
  },
  routeDot: {
    position: 'absolute',
    width: 14,
    height: 14,
    borderRadius: 999,
  },
  dashedCircle: {
    position: 'absolute',
    width: 50,
    height: 50,
    borderRadius: 999,
    borderWidth: 2,
    borderStyle: 'dashed',
    top: '22%',
    right: '15%',
    opacity: 0.4,
  },
  buildingBlock: {
    position: 'absolute',
    borderRadius: 3,
  },
  missionCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
  missionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 14,
  },
  missionLeft: {
    flex: 1,
  },
  missionTitle: {
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 4,
  },
  missionSubtitle: {
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 18,
  },
  xpBadge: {
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 8,
    alignItems: 'center',
    marginLeft: 10,
  },
  xpBadgeIcon: {
    fontSize: 14,
    color: '#1a0a12',
    fontWeight: '800',
  },
  xpBadgeLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: '#1a0a12',
  },
  xpBadgeValue: {
    fontSize: 14,
    fontWeight: '900',
    color: '#1a0a12',
  },
  progressTrack: {
    height: 10,
    borderRadius: 999,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
  },
  energyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  energyLabel: {
    fontSize: 12,
    fontWeight: '700',
  },
  energyValue: {
    fontSize: 12,
    fontWeight: '700',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 80,
    left: 18,
    right: 18,
    flexDirection: 'row',
    gap: 10,
  },
  pauseButton: {
    flex: 1,
    height: 56,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#c0092e',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  pauseContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  pauseIcon: {
    width: 30,
    height: 30,
    borderRadius: 999,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pauseText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  cameraButton: {
    width: 56,
    height: 56,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#2bb5a0',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 4,
  },
});
