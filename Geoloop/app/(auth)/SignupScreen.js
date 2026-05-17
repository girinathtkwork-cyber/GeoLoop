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
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import { evaluatePassword, validatePasswordStrong } from '../../lib/passwordPolicy';

export default function SignupScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { signup, isLoading } = useAuth();
  const toast = useToast();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  async function handleSignup() {
    if (!username || !email || !password || !confirmPassword) {
      toast.error('All fields are required');
      return;
    }
    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    const pw = validatePasswordStrong(password, { username, email });
    if (!pw.valid) {
      toast.error(pw.message);
      return;
    }
    const result = await signup(username, email, password);
    if (result.success) {
      toast.success('Account created — welcome aboard!');
      router.replace('/(auth)/OnboardingScreen');
    } else {
      const msg = result.error || 'Signup failed';
      if (msg.startsWith('Network error')) {
        toast.warning("Can't reach the server — is it running?");
      } else {
        toast.error(msg);
      }
    }
  }

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? Math.max(12, insets.top) : 0}
      >
        <ScrollView
          style={[styles.container, { backgroundColor: colors.background }]}
          contentContainerStyle={[styles.content, { paddingBottom: Math.max(30, insets.bottom + 20) }]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          automaticallyAdjustKeyboardInsets={Platform.OS === 'ios'}
        >
          {/* Yellow decorative blob */}
          <View style={[styles.yellowBlob, { backgroundColor: colors.warning, opacity: 0.2 }]} />
      <View style={[styles.pinkBlob, { backgroundColor: colors.accentSoft, opacity: 0.4 }]} />

      {/* Globe icon */}
      <View style={[styles.globeWrap, { backgroundColor: colors.accent }]}>
        <Ionicons name="person-add-outline" size={28} color="#fff" />
      </View>

      <Text style={[styles.title, { color: colors.accent }]}>GeoLoop</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>Join the Loop</Text>

      {/* Gradient bar */}
      <View style={styles.gradientBar}>
        <View style={[styles.gradientSegment, { backgroundColor: colors.aqua, flex: 1 }]} />
        <View style={[styles.gradientSegment, { backgroundColor: colors.warning, flex: 1 }]} />
        <View style={[styles.gradientSegment, { backgroundColor: colors.accent, flex: 2 }]} />
      </View>

      {/* Signup card */}
      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        {/* Username */}
        <Text style={[styles.fieldLabel, { color: colors.textPrimary }]}>Username</Text>
        <View style={[styles.inputWrap, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Ionicons name="at" size={18} color={colors.textMuted} style={styles.inputIcon} />
          <TextInput
            placeholder="Enter your username"
            placeholderTextColor={colors.textMuted}
            style={[styles.input, { color: colors.textPrimary }]}
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
          />
        </View>

        {/* Email */}
        <Text style={[styles.fieldLabel, { color: colors.textPrimary }]}>Email</Text>
        <View style={[styles.inputWrap, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Ionicons name="mail-outline" size={18} color={colors.textMuted} style={styles.inputIcon} />
          <TextInput
            placeholder="Enter your email"
            placeholderTextColor={colors.textMuted}
            style={[styles.input, { color: colors.textPrimary }]}
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />
        </View>

        {/* Password */}
        <Text style={[styles.fieldLabel, { color: colors.textPrimary }]}>Password</Text>
        <View style={[styles.inputWrap, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Ionicons name="lock-closed-outline" size={18} color={colors.textMuted} style={styles.inputIcon} />
          <TextInput
            placeholder="Strong password required"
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

        {password.length > 0 && (
          <View style={styles.checklist}>
            {evaluatePassword(password).map(rule => (
              <View key={rule.key} style={styles.checkRow}>
                <Ionicons
                  name={rule.met ? 'checkmark-circle' : 'ellipse-outline'}
                  size={16}
                  color={rule.met ? (colors.success || '#10b981') : colors.textMuted}
                />
                <Text style={[styles.checkText, { color: rule.met ? colors.textPrimary : colors.textMuted }]}>
                  {rule.label}
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* Confirm Password */}
        <Text style={[styles.fieldLabel, { color: colors.textPrimary }]}>Confirm Password</Text>
        <View style={[styles.inputWrap, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Ionicons name="shield-checkmark-outline" size={18} color={colors.textMuted} style={styles.inputIcon} />
          <TextInput
            placeholder="Re-enter password"
            placeholderTextColor={colors.textMuted}
            secureTextEntry={!showPassword}
            style={[styles.input, { color: colors.textPrimary }]}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />
        </View>

        {/* Create button */}
        <Pressable
          onPress={handleSignup}
          disabled={isLoading}
          style={({ pressed }) => [
            styles.primaryButton,
            {
              backgroundColor: colors.accent,
              opacity: pressed ? 0.88 : 1,
            },
          ]}
        >
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Text style={styles.primaryButtonText}>Sign Up</Text>
            </>
          )}
        </Pressable>

        {/* Divider */}
        <View style={styles.dividerRow}>
          <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
          <Text style={[styles.dividerText, { color: colors.textMuted }]}>Already enlisted?</Text>
          <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
        </View>

        {/* Login link */}
        <Pressable onPress={() => router.replace('/(auth)/SigninScreen')}>
          <Text style={[styles.linkText, { color: colors.accent }]}>
            Sign In →
          </Text>
        </Pressable>
      </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  keyboardContainer: { flex: 1 },
  container: { flex: 1 },
  content: { alignItems: 'center', paddingTop: 50, paddingHorizontal: 24, paddingBottom: 30 },
  yellowBlob: { position: 'absolute', top: 40, right: -50, width: 160, height: 160, borderRadius: 999 },
  pinkBlob: { position: 'absolute', bottom: 100, left: -60, width: 140, height: 140, borderRadius: 999 },
  globeWrap: {
    width: 60, height: 60, borderRadius: 999,
    alignItems: 'center', justifyContent: 'center', marginBottom: 12,
    shadowColor: '#c0092e', shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25, shadowRadius: 12, elevation: 6,
  },
  title: { fontSize: 36, fontWeight: '900', fontStyle: 'italic', letterSpacing: 0.5, marginBottom: 2 },
  subtitle: { fontSize: 16, fontWeight: '500', marginBottom: 16 },
  gradientBar: { width: '100%', height: 4, flexDirection: 'row', borderRadius: 999, overflow: 'hidden', marginBottom: 20 },
  gradientSegment: { height: '100%' },
  card: {
    width: '100%', borderRadius: 24, borderWidth: 1, padding: 20,
    shadowColor: '#000', shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06, shadowRadius: 16, elevation: 4,
  },
  fieldLabel: { fontSize: 13, fontWeight: '700', marginBottom: 6 },
  inputWrap: {
    flexDirection: 'row', alignItems: 'center',
    borderRadius: 14, borderWidth: 1, height: 50,
    paddingHorizontal: 14, marginBottom: 14,
  },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, fontSize: 15, fontWeight: '500' },
  eyeButton: { padding: 4 },
  primaryButton: {
    height: 56, borderRadius: 18, flexDirection: 'row',
    alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 4,
    shadowColor: '#c0092e', shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3, shadowRadius: 16, elevation: 6,
  },
  primaryButtonText: { color: '#fff', fontSize: 17, fontWeight: '800' },
  dividerRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 18, gap: 12 },
  dividerLine: { flex: 1, height: 1 },
  dividerText: { fontSize: 13, fontWeight: '500' },
  linkText: { fontSize: 15, fontWeight: '800', textAlign: 'center' },
  checklist: { marginBottom: 14, paddingHorizontal: 4 },
  checkRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  checkText: { fontSize: 13, marginLeft: 8, fontWeight: '500' },
});


