/**
 * Auth Service — handles signup, login, logout, session.
 * Currently uses mock data. Swap internals when backend is ready.
 */

// Mock session storage
let _currentSession = null;
let _currentUser = null;

const MOCK_USERS = {
  explorer: { id: 'u1', username: 'Explorer_Alpha', email: 'explorer@geoloop.io' },
};

export const authService = {
  /**
   * Sign up a new user
   */
  async signup(username, email, password) {
    // TODO: Replace with supabase.auth.signUp()
    await _delay(800);

    if (!username || !email || !password) {
      throw new Error('All fields are required');
    }
    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters');
    }

    const user = { id: `u_${Date.now()}`, username, email };
    _currentUser = user;
    _currentSession = { token: `mock_token_${Date.now()}`, user };
    return { user, session: _currentSession };
  },

  /**
   * Log in an existing user
   */
  async login(username, password) {
    // TODO: Replace with supabase.auth.signInWithPassword()
    await _delay(800);

    if (!username || !password) {
      throw new Error('Username and password are required');
    }

    // Mock: accept any credentials
    const user = { ...MOCK_USERS.explorer, username };
    _currentUser = user;
    _currentSession = { token: `mock_token_${Date.now()}`, user };
    return { user, session: _currentSession };
  },

  /**
   * Log out the current user
   */
  async logout() {
    // TODO: Replace with supabase.auth.signOut()
    await _delay(300);
    _currentUser = null;
    _currentSession = null;
    return { success: true };
  },

  /**
   * Get current session (if any)
   */
  async getSession() {
    // TODO: Replace with supabase.auth.getSession()
    await _delay(200);
    return _currentSession;
  },

  /**
   * Get current user
   */
  getUser() {
    return _currentUser;
  },

  /**
   * Listen for auth state changes
   */
  onAuthStateChange(callback) {
    // TODO: Replace with supabase.auth.onAuthStateChange()
    // Return unsubscribe function
    return () => {};
  },
};

function _delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
