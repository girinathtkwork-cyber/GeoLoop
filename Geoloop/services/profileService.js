/**
 * Profile Service — fetch and update user profile data.
 * Currently uses mock data.
 */

const MOCK_PROFILE = {
  id: 'u1',
  username: 'Explorer_Alpha',
  email: 'explorer@geoloop.io',
  level: 42,
  title: 'Master Pathfinder',
  loopPoints: 2450,
  globalRankPercent: 5,
  stats: {
    missions: 128,
    travelled: '842 km',
    cities: 15,
    rating: 4.9,
  },
  achievements: [
    { id: 'a1', title: 'Early Bird', detail: '7 morning missions completed' },
    { id: 'a2', title: 'Solo Trekker', detail: 'Reached top 5% globally' },
    { id: 'a3', title: 'Streak Master', detail: '11 days active streak' },
  ],
};

export const profileService = {
  async getProfile(userId) {
    // TODO: Replace with supabase.from('profiles').select().eq('id', userId)
    await _delay(300);
    return { ...MOCK_PROFILE };
  },

  async updateProfile(data) {
    // TODO: Replace with supabase.from('profiles').update(data).eq('id', userId)
    await _delay(500);
    Object.assign(MOCK_PROFILE, data);
    return { ...MOCK_PROFILE };
  },

  async getStats(userId) {
    // TODO: Replace with aggregation query
    await _delay(300);
    return MOCK_PROFILE.stats;
  },
};

function _delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
