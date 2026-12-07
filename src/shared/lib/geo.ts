import { ALL_SERVICE_AREAS } from "@/content/service-areas";

const PARMA_COORDS = ALL_SERVICE_AREAS.find((a) => a.name === "Parma")?.coords;

function haversineMiles(
  [lat1, lon1]: readonly [number, number],
  [lat2, lon2]: readonly [number, number],
): number {
  if (lat1 === lat2 && lon1 === lon2) return 0;

  const toRad = (d: number) => (d * Math.PI) / 180;
  const R = 3958.8; // Earth radius in miles
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  const distance = R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(distance * 10) / 10;
}

/**
 * Straight-line distance in miles from the Parma shop to a named service
 * area, derived from the coordinates already in ALL_SERVICE_AREAS. Returns
 * null if the city isn't in that list (nothing is invented or assumed).
 */
export function milesFromParma(cityName: string): number | null {
  if (!PARMA_COORDS) return null;
  const city = ALL_SERVICE_AREAS.find((a) => a.name === cityName);
  if (!city) return null;
  return haversineMiles(PARMA_COORDS, city.coords);
}

/**
 * Straight-line distance in miles between two named service areas. Used to
 * pick genuinely nearby cities for the "Nearby Cities We Serve" block, which
 * previously took the first six entries of the array — so the same six cities
 * were listed on every page and nine others received no sibling links at all.
 * Returns null when either city has no coordinates on record.
 */
export function milesBetweenCities(a: string, b: string): number | null {
  const cityA = ALL_SERVICE_AREAS.find((c) => c.name === a);
  const cityB = ALL_SERVICE_AREAS.find((c) => c.name === b);
  if (!cityA || !cityB) return null;
  return haversineMiles(cityA.coords, cityB.coords);
}
