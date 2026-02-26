"use client";

import { useRef, useMemo } from "react";
import { motion } from "framer-motion";
import DottedMap from "dotted-map";
import { CityGroup } from "@/lib/types";
import { CATEGORY_COLORS } from "@/lib/categories";
import { CITY_COORDINATES } from "@/lib/city-coords";

interface WorldMapProps {
    cityGroups: CityGroup[];
    userCity: string;
    onCityClick: (city: CityGroup) => void;
    selectedCity: CityGroup | null;
    lineColor?: string;
}

export default function WorldMap({
    cityGroups,
    userCity,
    onCityClick,
    selectedCity,
    lineColor = "#06b6d4",
}: WorldMapProps) {
    const svgRef = useRef<SVGSVGElement>(null);

    const svgMap = useMemo(() => {
        const map = new DottedMap({ height: 100, grid: "diagonal" });
        return map.getSVG({
            radius: 0.22,
            color: "#FFFFFF15",
            shape: "circle",
            backgroundColor: "transparent",
        });
    }, []);

    const projectPoint = (lat: number, lng: number) => {
        const x = (lng + 180) * (800 / 360);
        const y = (90 - lat) * (400 / 180);
        return { x, y };
    };

    const createCurvedPath = (
        start: { x: number; y: number },
        end: { x: number; y: number }
    ) => {
        const dx = end.x - start.x;
        const dy = end.y - start.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const midX = (start.x + end.x) / 2;
        const midY = Math.min(start.y, end.y) - dist * 0.25;
        return `M ${start.x} ${start.y} Q ${midX} ${midY} ${end.x} ${end.y}`;
    };

    const userCityCoords = CITY_COORDINATES[userCity];
    const userPoint = userCityCoords
        ? projectPoint(userCityCoords.lat, userCityCoords.lng)
        : null;

    const getMarkerSize = (count: number) => {
        const minSize = 3;
        const maxSize = 10;
        const maxCount = Math.max(...cityGroups.map((g) => g.count), 1);
        return minSize + ((count / maxCount) * (maxSize - minSize));
    };

    const getDominantCategory = (group: CityGroup) => {
        const entries = Object.entries(group.categories);
        if (entries.length === 0) return "Other";
        entries.sort((a, b) => b[1] - a[1]);
        return entries[0][0];
    };

    return (
        <div className="world-map-container">
            {/* Dotted map background */}
            <img
                src={`data:image/svg+xml;utf8,${encodeURIComponent(svgMap)}`}
                className="world-map-bg"
                alt="world map"
                draggable={false}
            />

            {/* SVG overlay for connections & markers */}
            <svg
                ref={svgRef}
                viewBox="0 0 800 400"
                className="world-map-svg"
            >
                <defs>
                    <linearGradient id="arc-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="white" stopOpacity="0" />
                        <stop offset="5%" stopColor={lineColor} stopOpacity="0.6" />
                        <stop offset="95%" stopColor={lineColor} stopOpacity="0.6" />
                        <stop offset="100%" stopColor="white" stopOpacity="0" />
                    </linearGradient>
                    <filter id="glow">
                        <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                    <filter id="glow-strong">
                        <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                {/* Connection arcs from user city */}
                {userPoint &&
                    cityGroups
                        .filter((g) => g.city !== userCity)
                        .map((group, i) => {
                            const endPoint = projectPoint(group.lat, group.lng);
                            return (
                                <motion.path
                                    key={`arc-${group.city}`}
                                    d={createCurvedPath(userPoint, endPoint)}
                                    fill="none"
                                    stroke="url(#arc-gradient)"
                                    strokeWidth="0.6"
                                    initial={{ pathLength: 0, opacity: 0 }}
                                    animate={{ pathLength: 1, opacity: 1 }}
                                    transition={{
                                        duration: 1.5,
                                        delay: 0.08 * i,
                                        ease: "easeOut",
                                    }}
                                />
                            );
                        })}

                {/* City markers */}
                {cityGroups.map((group) => {
                    const point = projectPoint(group.lat, group.lng);
                    const size = getMarkerSize(group.count);
                    const isUserCity = group.city === userCity;
                    const isSelected = selectedCity?.city === group.city;
                    const dominantCat = getDominantCategory(group);
                    const color = isUserCity
                        ? "#22d3ee"
                        : CATEGORY_COLORS[dominantCat] || "#94a3b8";

                    return (
                        <g
                            key={`city-${group.city}`}
                            className="city-marker-group"
                            onClick={() => onCityClick(group)}
                            style={{ cursor: "pointer" }}
                        >
                            {/* Outer glow pulse */}
                            <circle
                                cx={point.x}
                                cy={point.y}
                                r={size}
                                fill={color}
                                opacity="0.15"
                                filter="url(#glow)"
                            >
                                <animate
                                    attributeName="r"
                                    from={String(size)}
                                    to={String(size * 3)}
                                    dur="2.5s"
                                    repeatCount="indefinite"
                                />
                                <animate
                                    attributeName="opacity"
                                    from="0.15"
                                    to="0"
                                    dur="2.5s"
                                    repeatCount="indefinite"
                                />
                            </circle>

                            {/* Second pulse ring */}
                            <circle
                                cx={point.x}
                                cy={point.y}
                                r={size}
                                fill="none"
                                stroke={color}
                                strokeWidth="0.3"
                                opacity="0.3"
                            >
                                <animate
                                    attributeName="r"
                                    from={String(size)}
                                    to={String(size * 2.5)}
                                    dur="2.5s"
                                    begin="0.8s"
                                    repeatCount="indefinite"
                                />
                                <animate
                                    attributeName="opacity"
                                    from="0.3"
                                    to="0"
                                    dur="2.5s"
                                    begin="0.8s"
                                    repeatCount="indefinite"
                                />
                            </circle>

                            {/* Core dot */}
                            <motion.circle
                                cx={point.x}
                                cy={point.y}
                                r={size}
                                fill={color}
                                filter={isUserCity ? "url(#glow-strong)" : "url(#glow)"}
                                initial={{ scale: 0 }}
                                animate={{
                                    scale: isSelected ? 1.4 : 1,
                                }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            />

                            {/* User city special ring */}
                            {isUserCity && (
                                <>
                                    <circle
                                        cx={point.x}
                                        cy={point.y}
                                        r={size + 2}
                                        fill="none"
                                        stroke="#22d3ee"
                                        strokeWidth="0.5"
                                        opacity="0.6"
                                    />
                                    <circle
                                        cx={point.x}
                                        cy={point.y}
                                        r={size + 4}
                                        fill="none"
                                        stroke="#22d3ee"
                                        strokeWidth="0.3"
                                        opacity="0.3"
                                    />
                                </>
                            )}

                            {/* City label */}
                            <text
                                x={point.x}
                                y={point.y - size - 3}
                                textAnchor="middle"
                                fill="white"
                                fontSize="3.5"
                                fontFamily="Inter, system-ui, sans-serif"
                                fontWeight={isUserCity ? "600" : "400"}
                                opacity={isUserCity || isSelected || group.count >= 3 ? 0.9 : 0}
                                className="city-label"
                            >
                                {group.city}
                            </text>
                            <text
                                x={point.x}
                                y={point.y + size + 5}
                                textAnchor="middle"
                                fill={color}
                                fontSize="2.8"
                                fontFamily="Inter, system-ui, sans-serif"
                                fontWeight="500"
                                opacity={isUserCity || isSelected || group.count >= 3 ? 0.7 : 0}
                                className="city-count-label"
                            >
                                {group.count} {group.count === 1 ? "contact" : "contacts"}
                            </text>
                        </g>
                    );
                })}
            </svg>
        </div>
    );
}
