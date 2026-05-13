/**
 * Leaderboard Service — rankings and scores.
 * Currently uses mock data.
 */

const MOCK_RANKINGS = [
  { rank: 1, userId: 'u3', name: 'Vortex', points: 18500, trend: 0 },
  { rank: 2, userId: 'u4', name: 'Neo', points: 14200, trend: 2 },
  { rank: 3, userId: 'u5', name: 'Pulse', points: 12800, trend: -1 },
  { rank: 4, userId: 'u6', name: 'Cosmic_Ray', points: 9400, trend: 12 },
  { rank: 5, userId: 'u7', name: 'GeoKnight', points: 8900, trend: -2 },
  { rank: 6, userId: 'u8', name: 'LoopMaster', points: 8100, trend: 0 },
];

export const leaderboardService = {
  async getGlobalRanking(limit = 20, offset = 0) {
    // TODO: Replace with supabase query
    await _delay(400);
    return MOCK_RANKINGS.slice(offset, offset + limit);
  },

  async getRegionalRanking(region = 'default') {
    // TODO: Replace with region-filtered query
    await _delay(400);
    return MOCK_RANKINGS.slice(0, 5);
  },

  async getUserRank(userId) {
    // TODO: Replace with backend query
    await _delay(300);
    return { rank: 42, topPercent: 5, points: 2450, weeklyChange: 3 };
  },
};

function _delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
