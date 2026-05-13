/**
 * Friend Service — search, requests, friend list.
 * Currently uses mock data.
 */

const MOCK_FRIENDS = [
  { id: 'f1', userId: 'u3', username: 'Vortex', level: 38, status: 'accepted' },
  { id: 'f2', userId: 'u5', username: 'Pulse', level: 29, status: 'accepted' },
  { id: 'f3', userId: 'u6', username: 'Cosmic_Ray', level: 34, status: 'accepted' },
];

const MOCK_PENDING = [
  { id: 'r1', userId: 'u9', username: 'StarDust', level: 22, sentAt: '2024-12-10' },
  { id: 'r2', userId: 'u10', username: 'TrailBlazer', level: 18, sentAt: '2024-12-11' },
];

export const friendService = {
  async searchUsers(query) {
    // TODO: Replace with supabase query
    await _delay(400);
    if (!query) return [];
    return [
      { id: 'u11', username: 'LoopRunner', level: 15 },
      { id: 'u12', username: 'GeoNova', level: 27 },
    ].filter((u) => u.username.toLowerCase().includes(query.toLowerCase()));
  },

  async sendRequest(targetUserId) {
    // TODO: Replace with backend POST
    await _delay(500);
    return { success: true };
  },

  async acceptRequest(requestId) {
    // TODO: Replace with backend PATCH
    await _delay(400);
    return { success: true };
  },

  async rejectRequest(requestId) {
    // TODO: Replace with backend DELETE
    await _delay(400);
    return { success: true };
  },

  async getFriends() {
    // TODO: Replace with supabase query
    await _delay(400);
    return MOCK_FRIENDS;
  },

  async getPendingRequests() {
    // TODO: Replace with supabase query
    await _delay(400);
    return MOCK_PENDING;
  },
};

function _delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
