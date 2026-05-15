import React from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import { View, StyleSheet } from 'react-native';

import { useTheme } from '../../context/ThemeContext';

export const unstable_settings = {
  initialRouteName: 'DashboardScreen',
};

const icons = {
  DashboardScreen: ['compass-outline', 'compass'],
  LiveTrackingScreen: ['scan-outline', 'scan'],
  LeaderboardScreen: ['bar-chart-outline', 'bar-chart'],
  FriendsScreen: ['people-outline', 'people'],
  profile: ['person-outline', 'person'],
};

export default function TabsLayout() {
  const { colors } = useTheme();

  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.tabActive,
        tabBarInactiveTintColor: colors.tabInactive,
        tabBarStyle: {
          backgroundColor: colors.tabBackground,
          borderTopColor: colors.border,
          borderTopWidth: 0.5,
          height: 72,
          paddingBottom: 12,
          paddingTop: 8,
          elevation: 12,
          shadowColor: colors.shadow,
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.15,
          shadowRadius: 12,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '700',
          letterSpacing: 0.3,
          marginTop: 2,
        },
        tabBarIcon: ({ color, focused }) => {
          const pair = icons[route.name] || ['ellipse-outline', 'ellipse'];
          if (focused) {
            return (
              <View style={[styles.activeTab, { backgroundColor: colors.accent }]}>
                <Ionicons name={pair[1]} size={18} color="#fff" />
              </View>
            );
          }
          return <Ionicons name={pair[0]} size={20} color={color} />;
        },
      })}
    >
      <Tabs.Screen name="DashboardScreen" options={{ title: 'Missions' }} />
      <Tabs.Screen name="LiveTrackingScreen" options={{ title: 'Scan' }} />
      <Tabs.Screen name="LeaderboardScreen" options={{ title: 'Rank' }} />
      <Tabs.Screen name="FriendsScreen" options={{ title: 'Friends' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
      {/* Hidden screens — accessible via navigation only */}
      <Tabs.Screen name="MissionsScreen" options={{ href: null }} />
      <Tabs.Screen name="NotificationsScreen" options={{ href: null }} />
      <Tabs.Screen name="ActivityFeedScreen" options={{ href: null }} />
      <Tabs.Screen name="TerritoryResultScreen" options={{ href: null }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  activeTab: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -4,
  },
});
