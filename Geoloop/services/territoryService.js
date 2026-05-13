/**
 * Territory Service — territory creation, validation, and conflict detection.
 * Currently uses mock data.
 */

const MOCK_TERRITORIES = [
  { id: 't1', userId: 'u1', name: 'Central Park Loop', area: 12400, createdAt: '2024-12-01' },
  { id: 't2', userId: 'u2', name: 'River Trail', area: 8900, createdAt: '2024-12-05' },
];

export const territoryService = {
  /**
   * Submit a completed path for loop validation
   */
  async submitPath(pathData) {
    // TODO: Replace with backend POST /api/territories/validate
    await _delay(600);
    return {
      isValid: true,
      area: 5200 + Math.floor(Math.random() * 3000),
      polygon: pathData,
    };
  },

  /**
   * Validate if a loop meets minimum requirements
   */
  async validateLoop(pathData) {
    // TODO: Replace with backend validation
    await _delay(400);
    return {
      isValid: true,
      minimumAreaMet: true,
      speedConsistent: true,
      noSpoofDetected: true,
    };
  },

  /**
   * Create a territory from a validated polygon
   */
  async createTerritory(polygonData) {
    // TODO: Replace with supabase.from('territories').insert()
    await _delay(500);
    const territory = {
      id: `t_${Date.now()}`,
      userId: 'u1',
      area: polygonData.area || 5200,
      xpEarned: Math.floor((polygonData.area || 5200) / 20),
      conflicts: [],
      createdAt: new Date().toISOString(),
    };
    return territory;
  },

  /**
   * Get territories near a location
   */
  async getNearbyTerritories(lat, lng, radiusKm = 5) {
    // TODO: Replace with PostGIS ST_DWithin query
    await _delay(400);
    return MOCK_TERRITORIES;
  },

  /**
   * Get conflicts for a territory
   */
  async getConflicts(territoryId) {
    // TODO: Replace with backend query
    await _delay(300);
    return [];
  },
};

function _delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
