import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from './ThemeContext';

const ToastContext = createContext(null);

const LABELS = { success: 'SUCCESS', error: 'ERROR', warning: 'WARNING', info: 'INFO' };
const ICONS  = { success: 'checkmark', error: 'close', warning: 'warning', info: 'information' };

function typeColor(type, colors) {
  switch (type) {
    case 'success': return colors.success;
    case 'error':   return colors.accent;
    case 'warning': return colors.warning;
    case 'info':    return colors.danger;
    default:        return colors.accent;
  }
}

export function ToastProvider({ children }) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  const [toast, setToast] = useState(null);
  const translateY = useRef(new Animated.Value(-120)).current;
  const opacity    = useRef(new Animated.Value(0)).current;
  const timerRef   = useRef(null);

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  const hide = useCallback(() => {
    if (timerRef.current) { clearTimeout(timerRef.current); timerRef.current = null; }
    Animated.parallel([
      Animated.timing(translateY, { toValue: -120, duration: 220, useNativeDriver: true }),
      Animated.timing(opacity,    { toValue: 0,    duration: 220, useNativeDriver: true }),
    ]).start(() => setToast(null));
  }, [translateY, opacity]);

  const showToast = useCallback((type, message) => {
    if (timerRef.current) { clearTimeout(timerRef.current); timerRef.current = null; }
    translateY.setValue(-120);
    opacity.setValue(0);
    setToast({ type, message });
    Animated.parallel([
      Animated.spring(translateY, { toValue: 0, friction: 8, tension: 60, useNativeDriver: true }),
      Animated.timing(opacity,    { toValue: 1, duration: 200, useNativeDriver: true }),
    ]).start();
    timerRef.current = setTimeout(hide, 3500);
  }, [translateY, opacity, hide]);

  const api = {
    show:    showToast,
    success: (msg) => showToast('success', msg),
    error:   (msg) => showToast('error',   msg),
    warning: (msg) => showToast('warning', msg),
    info:    (msg) => showToast('info',    msg),
  };

  const color = toast ? typeColor(toast.type, colors) : colors.accent;

  return (
    <ToastContext.Provider value={api}>
      {children}
      {toast && (
        <Animated.View
          pointerEvents="box-none"
          style={[
            styles.overlay,
            { top: insets.top + 12, opacity, transform: [{ translateY }] },
          ]}
        >
          <View
            style={[
              styles.card,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                shadowColor: colors.shadow,
              },
            ]}
          >
            <View style={[styles.stripe, { backgroundColor: color }]} />
            <View style={[styles.iconBadge, { backgroundColor: color }]}>
              <Ionicons name={ICONS[toast.type]} size={16} color="#fff" />
            </View>
            <View style={styles.textBlock}>
              <Text style={[styles.label, { color }]}>{LABELS[toast.type]}</Text>
              <Text style={[styles.message, { color: colors.textPrimary }]}>{toast.message}</Text>
            </View>
            <Pressable onPress={hide} hitSlop={8} style={styles.closeBtn}>
              <Ionicons name="close" size={18} color={colors.textMuted} />
            </Pressable>
          </View>
        </Animated.View>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    left: 16,
    right: 16,
    zIndex: 9999,
    elevation: 20,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  stripe: {
    width: 6,
    alignSelf: 'stretch',
  },
  iconBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
    marginRight: 10,
    marginVertical: 12,
  },
  textBlock: {
    flex: 1,
    paddingVertical: 12,
  },
  label: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  message: {
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 18,
  },
  closeBtn: {
    padding: 12,
  },
});
