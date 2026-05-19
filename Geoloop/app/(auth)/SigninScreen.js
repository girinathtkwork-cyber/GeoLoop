import React, { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';

import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';

export default function SigninScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { login, isLoading } = useAuth();
  const toast = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  async function handleLogin() {
    if (!email || !password) {
      toast.error('Email and password are required');
      return;
    }
    const result = await login(email, password);
    if (result.success) {
      const username = result.user?.user_metadata?.username || 'Explorer';
      toast.success(`Welcome back, ${username}!`);
      router.replace('/(tabs)/DashboardScreen');
    } else {
      const msg = result.error || 'Login failed';
      if (msg.startsWith('Network error')) {
        toast.warning("Can't reach the server — is it running?");
      } else if (msg.startsWith('Account temporarily locked')) {
        toast.warning(msg);
      } else {
        toast.error(msg);
      }
    }
  }

  return (
    <KeyboardAvoidingView
      style={[styles.flex, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
    >
      <View style={[styles.yellowBlob, { backgroundColor: colors.warning, opacity: 0.25 }]} />

      <View style={[styles.globeWrap, { backgroundColor: colors.accent }]}>
        <Ionicons name="globe-outline" size={32} color="#fff" />
      </View>

      <Text style={[styles.title, { color: colors.accent }]}>GeoLoop</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>Access Portal</Text>

      <View style={styles.gradientBar}>
        <View style={[styles.gradientSegment, { backgroundColor: '#c0092e', flex: 2 }]} />
        <View style={[styles.gradientSegment, { backgroundColor: '#f4c700', flex: 1 }]} />
        <View style={[styles.gradientSegment, { backgroundColor: '#e87400', flex: 0.5 }]} />
      </View>

      <View style={[styles.loginCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={[styles.fieldLabel, { color: colors.textPrimary }]}>Email</Text>
        <View style={[styles.inputWrap, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Ionicons name="mail-outline" size={18} color={colors.textMuted} style={styles.inputIcon} />
          <TextInput
            placeholder="explorer@geoloop.io"
            placeholderTextColor={colors.textMuted}
            style={[styles.input, { color: colors.textPrimary }]}
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />
        </View>

        <View style={styles.passwordLabelRow}>
          <Text style={[styles.fieldLabel, { color: colors.textPrimary }]}>Password</Text>
          <Pressable><Text style={[styles.forgotText, { color: colors.accent }]}>Forgot?</Text></Pressable>
        </View>
        <View style={[styles.inputWrap, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Ionicons name="lock-closed-outline" size={18} color={colors.textMuted} style={styles.inputIcon} />
          <TextInput
            placeholder="••••••"
            placeholderTextColor={colors.textMuted}
            secureTextEntry={!showPassword}
            style={[styles.input, { color: colors.textPrimary }]}
            value={password}
            onChangeText={setPassword}
          />
          <Pressable onPress={() => setShowPassword(!showPassword)} style={styles.eyeButton}>
            <Ionicons name={showPassword ? 'eye-outline' : 'eye-off-outline'} size={18} color={colors.textMuted} />
          </Pressable>
        </View>

        <Pressable
          onPress={handleLogin}
          disabled={isLoading}
          style={({ pressed }) => [
            styles.primaryButton,
            { backgroundColor: colors.accent, opacity: pressed ? 0.88 : 1 },
          ]}
        >
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Text style={styles.primaryButtonText}>Initialize Uplink</Text>
              <Text style={styles.buttonIcon}>⚡</Text>
            </>
          )}
        </Pressable>

        <View style={styles.dividerRow}>
          <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
          <Text style={[styles.dividerText, { color: colors.textMuted }]}>Ready to play?</Text>
          <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
        </View>

        <Pressable onPress={() => router.push('/(auth)/SignupScreen')}>
          <Text style={[styles.createText, { color: colors.textSecondary }]}>
            New to the loop?{'  '}
            <Text style={[styles.createLink, { color: colors.accent }]}>Create an{'\n'}Operative</Text>
          </Text>
        </Pressable>
      </View>

      <View style={styles.footer}>
        <View style={styles.footerLinks}>
          <Text style={[styles.footerLink, { color: colors.textPrimary }]}>Privacy</Text>
          <Text style={[styles.footerLink, { color: colors.textPrimary }]}>Terms</Text>
          <Text style={[styles.footerLink, { color: colors.textPrimary }]}>Support</Text>
        </View>
        <Text style={[styles.versionText, { color: colors.textMuted }]}>
          SYSTEM V2.4.0 • LOCAL UPLINK STABLE
        </Text>
      </View>
    </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flex: 1 },
  content: { alignItems: 'center', paddingTop: 60, paddingHorizontal: 24, paddingBottom: 60 },
  yellowBlob: { position: 'absolute', top: 60, left: -40, width: 140, height: 140, borderRadius: 999 },
  globeWrap: {
    width: 60, height: 60, borderRadius: 999, alignItems: 'center', justifyContent: 'center', marginBottom: 14,
    shadowColor: '#c0092e', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.25, shadowRadius: 12, elevation: 6,
  },
  title: { fontSize: 40, fontWeight: '900', fontStyle: 'italic', letterSpacing: 0.5, marginBottom: 2 },
  subtitle: { fontSize: 17, fontWeight: '500', marginBottom: 18 },
  gradientBar: { width: '100%', height: 5, flexDirection: 'row', borderRadius: 999, overflow: 'hidden', marginBottom: 22 },
  gradientSegment: { height: '100%' },
  loginCard: {
    width: '100%', borderRadius: 24, borderWidth: 1, padding: 22,
    shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.06, shadowRadius: 16, elevation: 4,
  },
  fieldLabel: { fontSize: 14, fontWeight: '700', marginBottom: 8 },
  inputWrap: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, borderWidth: 1, height: 52, paddingHorizontal: 14, marginBottom: 18 },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, fontSize: 15, fontWeight: '500' },
  eyeButton: { padding: 4 },
  passwordLabelRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  forgotText: { fontSize: 13, fontWeight: '700' },
  primaryButton: {
    height: 58, borderRadius: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 4,
    shadowColor: '#c0092e', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.35, shadowRadius: 16, elevation: 6,
  },
  primaryButtonText: { color: '#fff', fontSize: 18, fontWeight: '800', letterSpacing: 0.3 },
  buttonIcon: { fontSize: 18 },
  dividerRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 20, gap: 12 },
  dividerLine: { flex: 1, height: 1 },
  dividerText: { fontSize: 13, fontWeight: '500' },
  createText: { fontSize: 14, fontWeight: '500', textAlign: 'center' },
  createLink: { fontWeight: '800' },
  footer: { marginTop: 40, alignItems: 'center' },
  footerLinks: { flexDirection: 'row', gap: 28, marginBottom: 10 },
  footerLink: { fontSize: 13, fontWeight: '700' },
  versionText: { fontSize: 10, fontWeight: '600', letterSpacing: 1.2 },
});
