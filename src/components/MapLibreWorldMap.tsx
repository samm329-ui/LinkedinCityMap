// src/components/MapLibreWorldMap.tsx
"use client";

import React, { useEffect, useRef, useMemo, useState } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import DottedMap from "dotted-map";
import { CityGroup } from "@/lib/types";
import "./maplibre-world-map.css";

// ── Tokyo Night palette ────────────────────────────────────────────
const TN = {
    bg: "#1a1b26",
    bgDark: "#16161e",
    bgHL: "#292e42",
    fg: "#c0caf5",
    blue: "#7aa2f7",
    cyan: "#7dcfff",
    magenta: "#bb9af7",
    green: "#9ece6a",
    red: "#f7768e",
    orange: "#ff9e64",
    yellow: "#e0af68",
    comment: "#565f89",
    water: "#13141f",
    land: "#1e1f2e",
};

// Neon blue — slightly cooler / lower color temp
const NEON_BLUE = "#6d9cf7";

interface MapProps {
    cityGroups: CityGroup[];
    userCity: string;
    onCityClick: (city: CityGroup) => void;
    selectedCity: CityGroup | null;
    initialCenter?: [number, number];
    initialZoom?: number;
    styleUrl?: string;
}

export default function MapLibreWorldMap({
    cityGroups,
    userCity,
    onCityClick,
    selectedCity,
    initialCenter = [78.9629, 20.5937],
    initialZoom = 3,
    styleUrl = "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json",
}: MapProps) {
    const mapContainerRef = useRef<HTMLDivElement | null>(null);
    const mapRef = useRef<maplibregl.Map | null>(null);
    const [userLocation, setUserLocation] = useState<[number, number] | null>(null);

    // ── Request geolocation once ────────────────────────────────────
    useEffect(() => {
        if (typeof navigator === "undefined" || !navigator.geolocation) return;
        navigator.geolocation.getCurrentPosition(
            (pos) => setUserLocation([pos.coords.longitude, pos.coords.latitude]),
            () => { },
            { enableHighAccuracy: false, timeout: 10000 }
        );
    }, []);

    // Arc origin: geolocation or fallback to userCity
    const arcOrigin = useMemo<[number, number] | null>(() => {
        if (userLocation) return userLocation;
        const uc = cityGroups.find((c) => c.city === userCity);
        return uc ? [uc.lng, uc.lat] : null;
    }, [userLocation, cityGroups, userCity]);

    // ── GeoJSON: city points — neon blue ────────────────────────────
    const citiesGeoJSON = useMemo(() => ({
        type: "FeatureCollection" as const,
        features: cityGroups.map((g) => ({
            type: "Feature" as const,
            geometry: { type: "Point" as const, coordinates: [g.lng, g.lat] },
            properties: { city: g.city, count: g.count, color: NEON_BLUE },
        })),
    }), [cityGroups]);

    // ── GeoJSON: straight-line arcs from user to ALL cities ─────────
    const arcsGeoJSON = useMemo(() => {
        if (!arcOrigin) return { type: "FeatureCollection" as const, features: [] as any[] };
        return {
            type: "FeatureCollection" as const,
            features: cityGroups.map((g) => ({
                type: "Feature" as const,
                geometry: {
                    type: "LineString" as const,
                    coordinates: [arcOrigin, [g.lng, g.lat]],
                },
                properties: {
                    weight: Math.max(0.5, Math.min(3, (g.count ?? 1) / 4)),
                },
            })),
        };
    }, [cityGroups, arcOrigin]);

    // User location GeoJSON
    const userLocGeoJSON = useMemo(() => {
        if (!arcOrigin) return { type: "FeatureCollection" as const, features: [] as any[] };
        return {
            type: "FeatureCollection" as const,
            features: [{
                type: "Feature" as const,
                geometry: { type: "Point" as const, coordinates: arcOrigin },
                properties: { label: "You" },
            }],
        };
    }, [arcOrigin]);

    // ── Map initialization ──────────────────────────────────────────
    useEffect(() => {
        if (!mapContainerRef.current || mapRef.current) return;

        const map = new maplibregl.Map({
            container: mapContainerRef.current,
            style: styleUrl,
            center: initialCenter,
            zoom: initialZoom,
            attributionControl: false,
        });
        mapRef.current = map;
        map.dragRotate.disable();
        map.touchZoomRotate.enable({ pinchRotate: false } as any);

        map.on("load", () => {
            // ─── 1) Tokyo Night basemap tinting ───────────────────────────
            try {
                for (const layer of map.getStyle().layers || []) {
                    const id = layer.id.toLowerCase();
                    if (/road|highway|motorway|rail|bridge|transit|ferry|airport|tunnel|service|path/.test(id) ||
                        (layer.type === "symbol" && /road|poi|transit/.test(id))) {
                        try { map.removeLayer(layer.id); } catch { }
                        continue;
                    }
                    try {
                        if (layer.type === "background") {
                            map.setPaintProperty(layer.id, "background-color", TN.bg);
                        } else if (id.includes("water") && layer.type === "fill") {
                            map.setPaintProperty(layer.id, "fill-color", TN.water);
                        } else if ((id.includes("land") || id.includes("earth")) && layer.type === "fill") {
                            map.setPaintProperty(layer.id, "fill-color", TN.land);
                        } else if (id.includes("building") && layer.type === "fill") {
                            map.setPaintProperty(layer.id, "fill-color", TN.bgHL);
                        } else if ((id.includes("boundary") || id.includes("admin") || id.includes("border")) && layer.type === "line") {
                            map.setPaintProperty(layer.id, "line-color", TN.comment);
                            map.setPaintProperty(layer.id, "line-opacity", 0.18);
                        } else if (layer.type === "symbol") {
                            try { map.setPaintProperty(layer.id, "text-color", TN.comment); } catch { }
                            try { map.setPaintProperty(layer.id, "text-halo-color", TN.bg); } catch { }
                        }
                    } catch { }
                }
            } catch { }

            // ─── 2) India international border — subtle custom outline ──
            map.addSource("india", { type: "geojson", data: "/india-border.geojson" });
            map.addLayer({
                id: "india-fill",
                type: "fill",
                source: "india",
                paint: { "fill-color": TN.land, "fill-opacity": 0.05 },
            });
            map.addLayer({
                id: "india-glow",
                type: "line",
                source: "india",
                paint: { "line-color": "#3b4261", "line-width": 3, "line-opacity": 0.06, "line-blur": 3 },
            });
            map.addLayer({
                id: "india-outline",
                type: "line",
                source: "india",
                paint: { "line-color": "#4a5580", "line-width": 1.8, "line-opacity": 0.55, "line-blur": 0.2 },
            });

            // ─── 3) Data sources ───────────────────────────────────────────
            map.addSource("cities", { type: "geojson", data: citiesGeoJSON as any });
            map.addSource("arcs", { type: "geojson", data: arcsGeoJSON as any });
            map.addSource("user-location", { type: "geojson", data: userLocGeoJSON as any });
            map.addSource("profiles", { type: "geojson", data: { type: "FeatureCollection", features: [] } });

            // ─── 4) Arc glow ───────────────────────────────────────────────
            map.addLayer({
                id: "links-glow",
                type: "line",
                source: "arcs",
                layout: { "line-cap": "round", "line-join": "round" },
                paint: {
                    "line-color": NEON_BLUE,
                    "line-width": ["interpolate", ["linear"], ["get", "weight"], 0, 2.5, 3, 6],
                    "line-opacity": ["interpolate", ["linear"], ["zoom"], 1, 0.04, 3, 0.07, 6, 0.12, 10, 0.18],
                    "line-blur": 5,
                },
            });

            // ─── 5) Arc lines — straight, neon blue ───────────────────────
            map.addLayer({
                id: "links-line",
                type: "line",
                source: "arcs",
                layout: { "line-cap": "round", "line-join": "round" },
                paint: {
                    "line-color": NEON_BLUE,
                    "line-width": ["interpolate", ["linear"], ["get", "weight"], 0, 0.5, 3, 1.8],
                    "line-opacity": ["interpolate", ["linear"], ["zoom"], 1, 0.25, 3, 0.40, 5, 0.55, 7, 0.70, 10, 0.90],
                },
            });

            // ─── 6) City circles — neon blue ──────────────────────────────
            map.addLayer({
                id: "cities-circle",
                type: "circle",
                source: "cities",
                paint: {
                    "circle-color": NEON_BLUE,
                    "circle-stroke-width": 0.5,
                    "circle-stroke-color": NEON_BLUE,
                    "circle-radius": [
                        "interpolate", ["linear"], ["zoom"],
                        2, ["interpolate", ["linear"], ["get", "count"], 0, 2, 20, 6],
                        6, ["interpolate", ["linear"], ["get", "count"], 0, 4, 20, 12],
                        10, ["interpolate", ["linear"], ["get", "count"], 0, 8, 20, 22],
                    ],
                    "circle-opacity": ["interpolate", ["linear"], ["zoom"], 2, 0.5, 5, 0.8, 8, 1],
                },
            });

            // ─── 7) City name labels ──────────────────────────────────────
            map.addLayer({
                id: "cities-label",
                type: "symbol",
                source: "cities",
                layout: {
                    "text-field": ["get", "city"],
                    "text-font": ["Open Sans Regular", "Arial Unicode MS Regular"],
                    "text-size": ["interpolate", ["linear"], ["zoom"], 3, 10, 7, 12, 10, 14],
                    "text-offset": [1.0, 0],
                    "text-anchor": "left",
                },
                paint: {
                    "text-color": TN.fg,
                    "text-halo-color": TN.bg,
                    "text-halo-width": 1.2,
                    "text-opacity": ["interpolate", ["linear"], ["zoom"], 2.5, 0, 4.5, 0.6, 7, 1],
                },
            });

            // ─── 8) Profile labels at zoom 8+ ────────────────────────────
            map.addLayer({
                id: "profiles-label",
                type: "symbol",
                source: "profiles",
                minzoom: 8,
                layout: {
                    "text-field": ["get", "name"],
                    "text-font": ["Open Sans Regular", "Arial Unicode MS Regular"],
                    "text-size": ["interpolate", ["linear"], ["zoom"], 8, 9, 10, 11, 12, 13],
                    "text-offset": [1.0, 0],
                    "text-anchor": "left",
                    "icon-allow-overlap": true,
                    "text-allow-overlap": false,
                },
                paint: {
                    "text-color": TN.cyan,
                    "text-halo-color": TN.bg,
                    "text-halo-width": 1,
                    "text-opacity": ["interpolate", ["linear"], ["zoom"], 8, 0, 9, 0.7, 11, 1],
                },
            });

            // ─── 9) Profile dot markers (small circles near city) ────────
            map.addLayer({
                id: "profiles-dot",
                type: "circle",
                source: "profiles",
                minzoom: 8,
                paint: {
                    "circle-color": TN.cyan,
                    "circle-radius": ["interpolate", ["linear"], ["zoom"], 8, 2, 11, 4, 14, 6],
                    "circle-opacity": ["interpolate", ["linear"], ["zoom"], 8, 0, 9, 0.5, 11, 0.85],
                    "circle-stroke-width": 0.5,
                    "circle-stroke-color": TN.bg,
                },
            });

            // ─── 10) Thin street-like connecting lines from city to profiles ─
            map.addSource("profile-links", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
            map.addLayer({
                id: "profile-links-line",
                type: "line",
                source: "profile-links",
                minzoom: 9,
                layout: { "line-cap": "round" },
                paint: {
                    "line-color": TN.comment,
                    "line-width": 0.5,
                    "line-opacity": ["interpolate", ["linear"], ["zoom"], 9, 0, 10, 0.25, 12, 0.5],
                    "line-dasharray": [3, 3],
                },
            });

            // ─── 11) User location — orange dot ──────────────────────────
            map.addLayer({
                id: "user-location-glow",
                type: "circle",
                source: "user-location",
                paint: {
                    "circle-color": TN.orange,
                    "circle-radius": ["interpolate", ["linear"], ["zoom"], 2, 12, 6, 18, 10, 26],
                    "circle-opacity": 0.15,
                    "circle-blur": 1,
                },
            });
            map.addLayer({
                id: "user-location-ring",
                type: "circle",
                source: "user-location",
                paint: {
                    "circle-color": "transparent",
                    "circle-stroke-width": 2,
                    "circle-stroke-color": TN.orange,
                    "circle-stroke-opacity": 0.5,
                    "circle-radius": ["interpolate", ["linear"], ["zoom"], 2, 8, 6, 12, 10, 20],
                },
            });
            map.addLayer({
                id: "user-location-dot",
                type: "circle",
                source: "user-location",
                paint: {
                    "circle-color": TN.orange,
                    "circle-stroke-width": 1.5,
                    "circle-stroke-color": "#ffffff",
                    "circle-radius": ["interpolate", ["linear"], ["zoom"], 2, 4, 6, 7, 10, 11],
                    "circle-opacity": 1,
                },
            });
            map.addLayer({
                id: "user-location-label",
                type: "symbol",
                source: "user-location",
                layout: {
                    "text-field": "📍 You",
                    "text-font": ["Open Sans Regular", "Arial Unicode MS Regular"],
                    "text-size": ["interpolate", ["linear"], ["zoom"], 3, 10, 7, 13],
                    "text-offset": [1.4, 0],
                    "text-anchor": "left",
                },
                paint: {
                    "text-color": TN.orange,
                    "text-halo-color": TN.bg,
                    "text-halo-width": 1.2,
                    "text-opacity": ["interpolate", ["linear"], ["zoom"], 3, 0.5, 6, 1],
                },
            });

            // ── Click: city circle → zoom to 11 + open panel ──────────
            map.on("click", "cities-circle", (e) => {
                const f = e.features?.[0];
                if (!f) return;
                const city = cityGroups.find((c) => c.city === f.properties?.city);
                if (city) {
                    onCityClick(city);
                    map.flyTo({ center: [city.lng, city.lat], zoom: 11, duration: 1500 });
                }
            });

            // ── Click: profile label → open LinkedIn ──────────────────
            map.on("click", "profiles-label", (e) => {
                const f = e.features?.[0];
                if (!f) return;
                const linkedin = f.properties?.linkedin;
                if (linkedin) window.open(linkedin, "_blank");
            });
            map.on("click", "profiles-dot", (e) => {
                const f = e.features?.[0];
                if (!f) return;
                const linkedin = f.properties?.linkedin;
                if (linkedin) window.open(linkedin, "_blank");
            });

            map.on("mouseenter", "cities-circle", () => { map.getCanvas().style.cursor = "pointer"; });
            map.on("mouseleave", "cities-circle", () => { map.getCanvas().style.cursor = ""; });
            map.on("mouseenter", "profiles-label", () => { map.getCanvas().style.cursor = "pointer"; });
            map.on("mouseleave", "profiles-label", () => { map.getCanvas().style.cursor = ""; });
            map.on("mouseenter", "profiles-dot", () => { map.getCanvas().style.cursor = "pointer"; });
            map.on("mouseleave", "profiles-dot", () => { map.getCanvas().style.cursor = ""; });

            // ── Profile labels + street links at zoom ─────────────────
            const updateProfilesLabels = () => {
                const z = map.getZoom();
                const profileSrc = map.getSource("profiles") as maplibregl.GeoJSONSource;
                const linksSrc = map.getSource("profile-links") as maplibregl.GeoJSONSource;
                if (!profileSrc) return;

                if (z < 8) {
                    profileSrc.setData({ type: "FeatureCollection", features: [] });
                    if (linksSrc) linksSrc.setData({ type: "FeatureCollection", features: [] });
                    return;
                }

                const bounds = map.getBounds();
                const profileFeatures: any[] = [];
                const linkFeatures: any[] = [];

                for (const cg of cityGroups) {
                    if (cg.lng < bounds.getWest() - 0.5 || cg.lng > bounds.getEast() + 0.5 ||
                        cg.lat < bounds.getSouth() - 0.5 || cg.lat > bounds.getNorth() + 0.5) continue;
                    if (!cg.profiles?.length) continue;

                    // Arrange profiles in a circular pattern around the city center
                    const count = Math.min(cg.profiles.length, 12);
                    const radius = 0.015; // degrees offset from city center

                    cg.profiles.slice(0, count).forEach((p, i) => {
                        const angle = (2 * Math.PI * i) / count - Math.PI / 2;
                        const pLng = cg.lng + radius * Math.cos(angle) * (1.5 + i * 0.05);
                        const pLat = cg.lat + radius * Math.sin(angle) * (1.5 + i * 0.05);

                        profileFeatures.push({
                            type: "Feature",
                            properties: {
                                name: p.name,
                                city: cg.city,
                                profileId: p.id,
                                linkedin: p.linkedin,
                            },
                            geometry: { type: "Point", coordinates: [pLng, pLat] },
                        });

                        // Thin line from city center to profile position
                        linkFeatures.push({
                            type: "Feature",
                            properties: {},
                            geometry: {
                                type: "LineString",
                                coordinates: [[cg.lng, cg.lat], [pLng, pLat]],
                            },
                        });
                    });
                }

                profileSrc.setData({ type: "FeatureCollection", features: profileFeatures });
                if (linksSrc) linksSrc.setData({ type: "FeatureCollection", features: linkFeatures });
            };

            map.on("moveend", updateProfilesLabels);
            map.on("zoomend", updateProfilesLabels);
            updateProfilesLabels();
        });

        return () => { try { map.remove(); } catch { } mapRef.current = null; };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // ── Reactive source updates ─────────────────────────────────────
    useEffect(() => {
        const map = mapRef.current;
        if (!map || !map.isStyleLoaded()) return;
        const update = (id: string, data: any) => {
            const src = map.getSource(id) as maplibregl.GeoJSONSource;
            if (src) src.setData(data);
        };
        update("cities", citiesGeoJSON);
        update("arcs", arcsGeoJSON);
        update("user-location", userLocGeoJSON);
    }, [cityGroups, arcsGeoJSON, citiesGeoJSON, userLocGeoJSON]);

    // ── Fly to selected city at zoom 11 ─────────────────────────────
    useEffect(() => {
        const map = mapRef.current;
        if (!map || !selectedCity) return;
        map.flyTo({ center: [selectedCity.lng, selectedCity.lat], zoom: 11, duration: 1500 });
    }, [selectedCity]);

    // ── Dotted overlay ──────────────────────────────────────────────
    const dottedSVG = useMemo(() => {
        try {
            const dmap = new DottedMap({ height: 100, grid: "diagonal" });
            return dmap.getSVG({ radius: 0.22, color: "#7aa2f710", shape: "circle", backgroundColor: "transparent" });
        } catch { return ""; }
    }, []);

    return (
        <div className="maplibre-worldmap-container">
            <div ref={mapContainerRef} className="maplibre-worldmap-canvas" />
            <div className="maplibre-dotted-overlay" dangerouslySetInnerHTML={{ __html: dottedSVG }} />
            <div className="maplibre-ui-overlay" />
        </div>
    );
}
