/**
 * Notification Service — push notifications and in-app alerts.
 * Currently uses mock data.
 */

const MOCK_NOTIFICATIONS = [
  {
    id: 'n1',
    type: 'territory_attack',
    title: 'Territory Under Attack!',
    body: 'Vortex is capturing your Central Park Loop territory.',
    read: false,
    createdAt: '2024-12-11T10:30:00Z',
  },
  {
    id: 'n2',
    type: 'friend_request',
    title: 'New Friend Request',
    body: 'StarDust wants to connect with you.',
    read: false,
    createdAt: '2024-12-11T09:15:00Z',
  },
  {
    id: 'n3',
    type: 'mission_complete',
    title: 'Mission Complete! 🎉',
    body: 'You completed Morning Sprinter and earned 150 XP.',
    read: true,
    createdAt: '2024-12-10T08:00:00Z',
  },
  {
    id: 'n4',
    type: 'rank_change',
    title: 'Rank Update',
    body: 'You moved up to #42 globally!',
    read: true,
    createdAt: '2024-12-09T18:00:00Z',
  },
];

export const notificationService = {
  async getAll() {
    // TODO: Replace with supabase query
    await _delay(400);
    return [...MOCK_NOTIFICATIONS];
  },

  async getUnreadCount() {
    await _delay(200);
    return MOCK_NOTIFICATIONS.filter((n) => !n.read).length;
  },

  async markRead(notificationId) {
    // TODO: Replace with supabase update
    await _delay(300);
    const notif = MOCK_NOTIFICATIONS.find((n) => n.id === notificationId);
    if (notif) notif.read = true;
    return { success: true };
  },

  async markAllRead() {
    await _delay(300);
    MOCK_NOTIFICATIONS.forEach((n) => { n.read = true; });
    return { success: true };
  },

  async registerPushToken(token) {
    // TODO: Replace with backend POST to store FCM token
    await _delay(300);
    return { success: true };
  },
};

function _delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
