/**
 * Activity Service — user activity feed.
 * Currently uses mock data.
 */

const MOCK_FEED = [
  {
    id: 'act1',
    type: 'territory_captured',
    title: 'Territory Captured',
    detail: 'You claimed "Central Park Loop" — 12,400 m²',
    xp: 620,
    timestamp: '2024-12-11T14:20:00Z',
  },
  {
    id: 'act2',
    type: 'mission_complete',
    title: 'Mission Complete',
    detail: 'Morning Sprinter — Walk 2km before 10:00 AM',
    xp: 150,
    timestamp: '2024-12-11T09:45:00Z',
  },
  {
    id: 'act3',
    type: 'rank_up',
    title: 'Rank Up!',
    detail: 'You moved from #45 to #42 globally',
    xp: 0,
    timestamp: '2024-12-10T22:00:00Z',
  },
  {
    id: 'act4',
    type: 'friend_added',
    title: 'New Friend',
    detail: 'You are now friends with Cosmic_Ray',
    xp: 0,
    timestamp: '2024-12-10T16:30:00Z',
  },
  {
    id: 'act5',
    type: 'territory_lost',
    title: 'Territory Lost',
    detail: 'Vortex captured part of your River Trail territory',
    xp: -80,
    timestamp: '2024-12-09T11:00:00Z',
  },
];

export const activityService = {
  async getFeed(limit = 20, offset = 0) {
    // TODO: Replace with supabase query
    await _delay(400);
    return MOCK_FEED.slice(offset, offset + limit);
  },

  async getForUser(userId) {
    // TODO: Replace with filtered query
    await _delay(400);
    return MOCK_FEED;
  },
};

function _delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
