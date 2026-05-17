/**
 * GeoLoop API Client
 * 
 * Single file that handles all communication with the Express backend.
 * Backend source: Riya's branch (backend/ folder at repo root).
 *
 * Backend endpoints:
 *   POST /auth/signup            → { email, password, username }
 *   POST /auth/login             → { email, password }
 *   POST /auth/logout
 *   GET  /profile/:id
 *   PUT  /profile/:id            → { username?, email?, avatar_url?, bio? }
 *   GET  /stats/:id
 *   PUT  /stats/:id              → { ...fields }
 *   PATCH /stats/:id/increment   → { xp?, energy?, loop_points? }
 *   POST /passport/add           → { user_id, city, country }
 *   GET  /passport/:id
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

// ─── Configuration ──────────────────────────────────────────────
// TODO: Update this when you deploy the backend
const API_BASE_URL = 'http://192.168.0.144:5000'; // LAN IP — works for physical iOS and Android devices on same WiFi

const STORAGE_KEYS = {
  USER: '@geoloop_user',
  SESSION: '@geoloop_session',
};

// ─── HTTP Helper ────────────────────────────────────────────────

async function request(method, path, body = null) {
  try {
    const options = {
      method,
      headers: { 'Content-Type': 'application/json' },
    };

    if (body && method !== 'GET') {
      options.body = JSON.stringify(body);
    }

    const res = await fetch(`${API_BASE_URL}${path}`, options);
    const json = await res.json();

    if (!res.ok || json.success === false) {
      return {
        success: false,
        error: json.message || `Request failed (${res.status})`,
        code: json.code || 'UNKNOWN_ERROR',
      };
    }

    return { success: true, data: json.data ?? json };
  } catch (err) {
    return {
      success: false,
      error: err.message || 'Network error — is the backend running?',
      code: 'NETWORK_ERROR',
    };
  }
}

// ─── Auth ───────────────────────────────────────────────────────

/**
 * POST /auth/signup
 * Backend creates auth user + profile row + stats row in one go.
 */
export async function signup(email, password, username) {
  const result = await request('POST', '/auth/signup', { email, password, username });

  if (!result.success) throw new Error(result.error);

  const { user, profile, stats } = result.data;

  // Build a user object the UI already understands
  const enrichedUser = {
    ...user,
    user_metadata: { username: profile?.username || username },
    profile,
    stats,
  };

  await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(enrichedUser));
  return { user: enrichedUser };
}

/**
 * POST /auth/login
 * Returns user + session. We also fetch profile for the username.
 */
export async function login(email, password) {
  const result = await request('POST', '/auth/login', { email, password });

  if (!result.success) throw new Error(result.error);

  const { user, session } = result.data;

  // Fetch profile so we have username for the UI
  let profile = null;
  if (user?.id) {
    const profileRes = await request('GET', `/profile/${user.id}`);
    if (profileRes.success) profile = profileRes.data;
  }

  const enrichedUser = {
    ...user,
    user_metadata: { username: profile?.username || user?.email?.split('@')[0] || 'Explorer' },
    profile,
  };

  await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(enrichedUser));
  if (session) await AsyncStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(session));

  return { user: enrichedUser, session };
}

/**
 * POST /auth/logout
 */
export async function logout() {
  await request('POST', '/auth/logout');
  await AsyncStorage.multiRemove([STORAGE_KEYS.USER, STORAGE_KEYS.SESSION]);
  return true;
}

/**
 * Restore persisted session from AsyncStorage.
 */
export async function getSession() {
  try {
    const userJson = await AsyncStorage.getItem(STORAGE_KEYS.USER);
    if (!userJson) return null;
    return { user: JSON.parse(userJson) };
  } catch {
    return null;
  }
}

// ─── Profile ────────────────────────────────────────────────────

/**
 * GET /profile/:id
 */
export async function getProfile(userId) {
  const result = await request('GET', `/profile/${userId}`);
  if (!result.success) throw new Error(result.error);
  return result.data;
}

/**
 * PUT /profile/:id
 */
export async function updateProfile(userId, data) {
  const result = await request('PUT', `/profile/${userId}`, data);
  if (!result.success) throw new Error(result.error);
  return result.data;
}

// ─── Stats ──────────────────────────────────────────────────────

/**
 * GET /stats/:id
 */
export async function getStats(userId) {
  const result = await request('GET', `/stats/${userId}`);
  if (!result.success) throw new Error(result.error);
  return result.data;
}

/**
 * PUT /stats/:id
 */
export async function updateStats(userId, data) {
  const result = await request('PUT', `/stats/${userId}`, data);
  if (!result.success) throw new Error(result.error);
  return result.data;
}

/**
 * PATCH /stats/:id/increment
 */
export async function incrementStats(userId, { xp = 0, energy = 0, loop_points = 0 }) {
  const result = await request('PATCH', `/stats/${userId}/increment`, { xp, energy, loop_points });
  if (!result.success) throw new Error(result.error);
  return result.data;
}

// ─── Passport (Visited Cities) ──────────────────────────────────

/**
 * POST /passport/add
 */
export async function addVisitedCity(userId, city, country) {
  const result = await request('POST', '/passport/add', { user_id: userId, city, country });
  if (!result.success) throw new Error(result.error);
  return result.data;
}

/**
 * GET /passport/:id
 */
export async function getVisitedCities(userId) {
  const result = await request('GET', `/passport/${userId}`);
  if (!result.success) throw new Error(result.error);
  return result.data;
}
