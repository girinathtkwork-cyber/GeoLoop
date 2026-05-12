import React, { useContext, useEffect } from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { ThemeContext } from '../context/ThemeContext';
import ScreenViewer from '../components/ScreenViewer';
import { screens } from '../assets/screens';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const ProfileStack = createNativeStackNavigator();

function ThemeToggle() {
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);
  return (
    <TouchableOpacity onPress={toggleTheme} style={{ marginRight: 15 }}>
      <Text style={{ fontSize: 20 }}>{isDarkMode ? '☀️' : '🌙'}</Text>
    </TouchableOpacity>
  );
}

function SplashScreen({ navigation }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('AccessPortal');
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigation]);

  return <ScreenViewer screenData={screens.GeoLoopSplash} />;
}

function AccessPortalScreen({ navigation }) {
  return (
    <>
      <ScreenViewer screenData={screens.AccessPortal} />
      <TouchableOpacity 
        style={{ position: 'absolute', bottom: 50, alignSelf: 'center', backgroundColor: 'rgba(0, 240, 255, 0.5)', padding: 15, borderRadius: 8 }}
        onPress={() => navigation.replace('MainTabs')}
      >
        <Text style={{ color: 'white', fontWeight: 'bold' }}>Simulate Sign In</Text>
      </TouchableOpacity>
    </>
  );
}

const DashboardScreen = () => <ScreenViewer screenData={screens.Dashboard} />;
const LiveTrackingScreen = () => <ScreenViewer screenData={screens.LiveTracking} />;
const MissionsScreen = () => <ScreenViewer screenData={screens.Missions} />;
const LeaderboardScreen = () => <ScreenViewer screenData={screens.Leaderboard} />;

function PlayerProfileScreen({ navigation }) {
  return (
    <>
      <ScreenViewer screenData={screens.PlayerProfile} />
      <TouchableOpacity 
        style={{ position: 'absolute', top: 50, right: 20, backgroundColor: 'rgba(0, 240, 255, 0.5)', padding: 10, borderRadius: 5 }}
        onPress={() => navigation.navigate('Settings')}
      >
        <Text style={{ color: 'white', fontWeight: 'bold' }}>Settings</Text>
      </TouchableOpacity>
    </>
  );
}
const SettingsScreen = () => <ScreenViewer screenData={screens.Settings} />;

function ProfileStackNavigator() {
  return (
    <ProfileStack.Navigator screenOptions={{ headerShown: false }}>
      <ProfileStack.Screen name="PlayerProfileMain" component={PlayerProfileScreen} />
      <ProfileStack.Screen 
        name="Settings" 
        component={SettingsScreen} 
        options={{ headerShown: true, headerRight: () => <ThemeToggle />, headerStyle: { backgroundColor: '#111225' }, headerTintColor: '#fff' }}
      />
    </ProfileStack.Navigator>
  );
}

function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerRight: () => <ThemeToggle />,
        tabBarActiveTintColor: '#00f0ff',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: { backgroundColor: '#111225' },
        headerStyle: { backgroundColor: '#111225' },
        headerTintColor: '#fff',
      }}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Live" component={LiveTrackingScreen} />
      <Tab.Screen name="Missions" component={MissionsScreen} />
      <Tab.Screen name="Leaderboard" component={LeaderboardScreen} />
      <Tab.Screen name="Profile" component={ProfileStackNavigator} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="AccessPortal" component={AccessPortalScreen} />
        <Stack.Screen name="MainTabs" component={MainTabNavigator} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
