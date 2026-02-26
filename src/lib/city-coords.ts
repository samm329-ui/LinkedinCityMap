import { CityCoord } from "./types";

export const CITY_COORDINATES: Record<string, CityCoord> = {
    // India
    "Bengaluru": { lat: 12.9716, lng: 77.5946 },
    "Mumbai": { lat: 19.0760, lng: 72.8777 },
    "Delhi": { lat: 28.7041, lng: 77.1025 },
    "Hyderabad": { lat: 17.3850, lng: 78.4867 },
    "Chennai": { lat: 13.0827, lng: 80.2707 },
    "Pune": { lat: 18.5204, lng: 73.8567 },
    "Kolkata": { lat: 22.5726, lng: 88.3639 },
    "Ahmedabad": { lat: 23.0225, lng: 72.5714 },

    // North America
    "New York": { lat: 40.7128, lng: -74.0060 },
    "San Francisco": { lat: 37.7749, lng: -122.4194 },
    "Los Angeles": { lat: 34.0522, lng: -118.2437 },
    "Chicago": { lat: 41.8781, lng: -87.6298 },
    "Seattle": { lat: 47.6062, lng: -122.3321 },
    "Austin": { lat: 30.2672, lng: -97.7431 },
    "Boston": { lat: 42.3601, lng: -71.0589 },
    "Miami": { lat: 25.7617, lng: -80.1918 },
    "Toronto": { lat: 43.6532, lng: -79.3832 },
    "Vancouver": { lat: 49.2827, lng: -123.1207 },

    // Europe
    "London": { lat: 51.5074, lng: -0.1278 },
    "Berlin": { lat: 52.5200, lng: 13.4050 },
    "Paris": { lat: 48.8566, lng: 2.3522 },
    "Amsterdam": { lat: 52.3676, lng: 4.9041 },
    "Dublin": { lat: 53.3498, lng: -6.2603 },
    "Lisbon": { lat: 38.7223, lng: -9.1393 },
    "Stockholm": { lat: 59.3293, lng: 18.0686 },
    "Barcelona": { lat: 41.3851, lng: 2.1734 },
    "Zurich": { lat: 47.3769, lng: 8.5417 },
    "Munich": { lat: 48.1351, lng: 11.5820 },

    // Middle East
    "Dubai": { lat: 25.2048, lng: 55.2708 },
    "Tel Aviv": { lat: 32.0853, lng: 34.7818 },
    "Riyadh": { lat: 24.7136, lng: 46.6753 },

    // Asia Pacific
    "Singapore": { lat: 1.3521, lng: 103.8198 },
    "Tokyo": { lat: 35.6762, lng: 139.6503 },
    "Seoul": { lat: 37.5665, lng: 126.9780 },
    "Sydney": { lat: -33.8688, lng: 151.2093 },
    "Melbourne": { lat: -37.8136, lng: 144.9631 },
    "Jakarta": { lat: -6.2088, lng: 106.8456 },
    "Bangkok": { lat: 13.7563, lng: 100.5018 },
    "Ho Chi Minh City": { lat: 10.8231, lng: 106.6297 },
    "Manila": { lat: 14.5995, lng: 120.9842 },
    "Hong Kong": { lat: 22.3193, lng: 114.1694 },
    "Shanghai": { lat: 31.2304, lng: 121.4737 },
    "Beijing": { lat: 39.9042, lng: 116.4074 },

    // Africa
    "Lagos": { lat: 6.5244, lng: 3.3792 },
    "Nairobi": { lat: -1.2921, lng: 36.8219 },
    "Cape Town": { lat: -33.9249, lng: 18.4241 },
    "Cairo": { lat: 30.0444, lng: 31.2357 },

    // South America
    "São Paulo": { lat: -23.5505, lng: -46.6333 },
    "Buenos Aires": { lat: -34.6037, lng: -58.3816 },
    "Bogotá": { lat: 4.7110, lng: -74.0721 },
    "Mexico City": { lat: 19.4326, lng: -99.1332 },
    "Lima": { lat: -12.0464, lng: -77.0428 },
};

// City name normalization aliases
export const CITY_ALIASES: Record<string, string> = {
    "bangalore": "Bengaluru",
    "bengaluru": "Bengaluru",
    "bombay": "Mumbai",
    "calcutta": "Kolkata",
    "madras": "Chennai",
    "new delhi": "Delhi",
    "nyc": "New York",
    "new york city": "New York",
    "sf": "San Francisco",
    "la": "Los Angeles",
    "sao paulo": "São Paulo",
    "saopaulo": "São Paulo",
    "hcmc": "Ho Chi Minh City",
    "saigon": "Ho Chi Minh City",
    "mexico df": "Mexico City",
    "cdmx": "Mexico City",
};

export function normalizeCity(city: string): string {
    const lower = city.trim().toLowerCase();
    if (CITY_ALIASES[lower]) return CITY_ALIASES[lower];
    // Try title case matching
    const titleCase = city.trim().split(/\s+/).map(w =>
        w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()
    ).join(" ");
    if (CITY_COORDINATES[titleCase]) return titleCase;
    // Return original with title case
    return titleCase;
}

export function getCityCoords(city: string): CityCoord | null {
    const normalized = normalizeCity(city);
    return CITY_COORDINATES[normalized] || null;
}
