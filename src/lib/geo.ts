export interface Position { lat: number; lng: number }

/** Metres from the centre of a branch's street map to its edge. Redraw with `npm run maps` after changing it. */
export const MAP_RADIUS = 950

function offset(from: Position, to: Position) {
  const north = (to.lat - from.lat) * 111320
  const east = (to.lng - from.lng) * 111320 * Math.cos((from.lat * Math.PI) / 180)
  return { north, east }
}

/** Straight-line distance, rounded to the nearest 50 metres. */
export function metresBetween(from: Position, to: Position) {
  const { north, east } = offset(from, to)
  return Math.round(Math.hypot(north, east) / 50) * 50
}

/** Where a place falls on the street map centred on `from`, in percent. */
export function onMap(from: Position, to: Position) {
  const { north, east } = offset(from, to)
  return { left: `${50 + (east / MAP_RADIUS) * 50}%`, top: `${50 - (north / MAP_RADIUS) * 50}%` }
}

/** "about 900 m", "about 9 km" */
export const distance = (metres: number) =>
  metres < 1000 ? `about ${metres} m` : `about ${Math.round(metres / 1000)} km`
