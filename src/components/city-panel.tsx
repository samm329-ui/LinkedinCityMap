"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CityGroup } from "@/lib/types";
import { CATEGORY_COLORS } from "@/lib/categories";

interface CityPanelProps {
    cityGroup: CityGroup | null;
    onClose: () => void;
}

export default function CityPanel({ cityGroup, onClose }: CityPanelProps) {
    if (!cityGroup) return null;

    const sortedCategories = Object.entries(cityGroup.categories).sort(
        (a, b) => b[1] - a[1]
    );

    return (
        <AnimatePresence>
            {cityGroup && (
                <motion.div
                    className="city-panel"
                    initial={{ x: 400, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: 400, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                >
                    {/* Header */}
                    <div className="city-panel-header">
                        <div>
                            <h2 className="city-panel-title">{cityGroup.city}</h2>
                            <p className="city-panel-count">
                                {cityGroup.count} {cityGroup.count === 1 ? "contact" : "contacts"}
                            </p>
                        </div>
                        <button className="city-panel-close" onClick={onClose} aria-label="Close">
                            <svg
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path d="M18 6L6 18M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    {/* Category breakdown */}
                    <div className="category-breakdown">
                        <h3 className="section-title">Categories</h3>
                        <div className="category-bars">
                            {sortedCategories.map(([cat, count]) => (
                                <div key={cat} className="category-bar-item">
                                    <div className="category-bar-header">
                                        <span
                                            className="category-dot"
                                            style={{
                                                backgroundColor:
                                                    CATEGORY_COLORS[cat] || CATEGORY_COLORS["Other"],
                                            }}
                                        />
                                        <span className="category-name">{cat}</span>
                                        <span className="category-count">{count}</span>
                                    </div>
                                    <div className="category-bar-track">
                                        <motion.div
                                            className="category-bar-fill"
                                            style={{
                                                backgroundColor:
                                                    CATEGORY_COLORS[cat] || CATEGORY_COLORS["Other"],
                                            }}
                                            initial={{ width: 0 }}
                                            animate={{
                                                width: `${(count / cityGroup.count) * 100}%`,
                                            }}
                                            transition={{ duration: 0.5, ease: "easeOut" }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* People list */}
                    <div className="people-list">
                        <h3 className="section-title">People</h3>
                        <div className="people-scroll">
                            {cityGroup.profiles.map((profile) => (
                                <a
                                    key={profile.id}
                                    href={profile.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="person-card"
                                >
                                    <div className="person-avatar">
                                        {profile.name
                                            .split(" ")
                                            .map((n) => n[0])
                                            .join("")
                                            .substring(0, 2)}
                                    </div>
                                    <div className="person-info">
                                        <span className="person-name">{profile.name}</span>
                                        <span className="person-title">{profile.title}</span>
                                    </div>
                                    <svg
                                        className="person-link-icon"
                                        width="14"
                                        height="14"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                    >
                                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                                        <polyline points="15 3 21 3 21 9" />
                                        <line x1="10" y1="14" x2="21" y2="3" />
                                    </svg>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Coordinates */}
                    <div className="city-coords-info">
                        <span>{cityGroup.lat.toFixed(2)}°, {cityGroup.lng.toFixed(2)}°</span>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
