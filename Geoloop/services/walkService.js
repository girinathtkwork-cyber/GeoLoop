/**
 * Walk Service — manages walking sessions and GPS point collection.
 * Currently uses mock data.
 */

let _activeSession = null;
let _pathPoints = [];

export const walkService = {
  /**
   * Start a new walking session
   */
  async startSession() {
    // TODO: Create session record in backend
    _activeSession = {
      id: `ws_${Date.now()}`,
      startTime: new Date().toISOString(),
      status: 'active',
    };
    _pathPoints = [];
    return _activeSession;
  },

  /**
   * Stop the current walking session and finalize path
   */
  async stopSession() {
    // TODO: Send finalized path to backend
    if (!_activeSession) throw new Error('No active session');

    _activeSession.status = 'completed';
    _activeSession.endTime = new Date().toISOString();
    const result = {
      session: { ..._activeSession },
      path: [..._pathPoints],
      distance: _calculateDistance(_pathPoints),
    };
    _activeSession = null;
    return result;
  },

  /**
   * Add a GPS point to the current session
   */
  addPoint(lat, lng, timestamp, speed) {
    if (!_activeSession) return;
    _pathPoints.push({ lat, lng, timestamp, speed });
  },

  /**
   * Get the current active session
   */
  getCurrentSession() {
    return _activeSession;
  },

  /**
   * Get current path points
   */
  getPath() {
    return [..._pathPoints];
  },

  /**
   * Detect if the current path forms a closed loop
   */
  detectLoopClosure(thresholdMeters = 30) {
    if (_pathPoints.length < 10) return { isLoop: false };

    const start = _pathPoints[0];
    const end = _pathPoints[_pathPoints.length - 1];
    const distance = _haversine(start.lat, start.lng, end.lat, end.lng);

    return {
      isLoop: distance <= thresholdMeters,
      distanceToStart: distance,
    };
  },
};

function _calculateDistance(points) {
  let total = 0;
  for (let i = 1; i < points.length; i++) {
    total += _haversine(
      points[i - 1].lat, points[i - 1].lng,
      points[i].lat, points[i].lng
    );
  }
  return total;
}

function _haversine(lat1, lng1, lat2, lng2) {
  const R = 6371000;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
    Math.cos((lat2 * Math.PI) / 180) *
    Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
