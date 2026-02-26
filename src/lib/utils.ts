import { Profile, CityGroup } from "./types";
import { getCityCoords, normalizeCity } from "./city-coords";

export function groupByCity(profiles: Profile[]): CityGroup[] {
    const groups: Record<string, CityGroup> = {};

    for (const profile of profiles) {
        const normalizedCity = normalizeCity(profile.city);
        const coords = getCityCoords(normalizedCity);
        if (!coords) continue;

        if (!groups[normalizedCity]) {
            groups[normalizedCity] = {
                city: normalizedCity,
                lat: coords.lat,
                lng: coords.lng,
                profiles: [],
                count: 0,
                categories: {},
            };
        }

        groups[normalizedCity].profiles.push(profile);
        groups[normalizedCity].count++;
        groups[normalizedCity].categories[profile.category] =
            (groups[normalizedCity].categories[profile.category] || 0) + 1;
    }

    return Object.values(groups);
}

export function filterProfiles(
    profiles: Profile[],
    search: string,
    category: string,
    city: string
): Profile[] {
    return profiles.filter((p) => {
        const q = search.toLowerCase();
        const matchSearch =
            !search ||
            p.name.toLowerCase().includes(q) ||
            p.title.toLowerCase().includes(q) ||
            p.city.toLowerCase().includes(q);
        const matchCategory = !category || category === "All" || p.category === category;
        const matchCity =
            !city || city === "All" || normalizeCity(p.city) === normalizeCity(city);
        return matchSearch && matchCategory && matchCity;
    });
}

export function getUniqueCategories(profiles: Profile[]): string[] {
    const cats = new Set(profiles.map((p) => p.category));
    return ["All", ...Array.from(cats).sort()];
}

export function getUniqueCities(profiles: Profile[]): string[] {
    const cities = new Set(profiles.map((p) => normalizeCity(p.city)));
    return ["All", ...Array.from(cities).sort()];
}
