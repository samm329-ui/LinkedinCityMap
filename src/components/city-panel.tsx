"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CityGroup } from "@/lib/types";
import { CATEGORY_COLORS } from "@/lib/categories";

interface CityPanelProps {
    cityGroup: CityGroup | null;
    onClose: () => void;
}

/** Facebook-style male silhouette SVG */
function MaleIcon() {
    return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <circle cx="14" cy="14" r="14" fill="#2d3250" />
            <circle cx="14" cy="10" r="4.5" fill="#7aa2f7" />
            <path d="M6 24c0-4.418 3.582-8 8-8s8 3.582 8 8" fill="#7aa2f7" />
        </svg>
    );
}

/** Facebook-style female silhouette SVG */
function FemaleIcon() {
    return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <circle cx="14" cy="14" r="14" fill="#2d2640" />
            <circle cx="14" cy="10" r="4.5" fill="#bb9af7" />
            <path d="M6 24c0-4.418 3.582-8 8-8s8 3.582 8 8" fill="#bb9af7" />
        </svg>
    );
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
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
                                        <span className="category-dot" style={{ backgroundColor: CATEGORY_COLORS[cat] || CATEGORY_COLORS["Other"] }} />
                                        <span className="category-name">{cat}</span>
                                        <span className="category-count">{count}</span>
                                    </div>
                                    <div className="category-bar-track">
                                        <motion.div
                                            className="category-bar-fill"
                                            style={{ backgroundColor: CATEGORY_COLORS[cat] || CATEGORY_COLORS["Other"] }}
                                            initial={{ width: 0 }}
                                            animate={{ width: `${(count / cityGroup.count) * 100}%` }}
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
                                    <div className="person-avatar-icon">
                                        {profile.gender === "female" ? <FemaleIcon /> : <MaleIcon />}
                                    </div>
                                    <div className="person-info">
                                        <span className="person-name">{profile.name}</span>
                                        <span className="person-title">{profile.title}</span>
                                    </div>
                                    {/* LinkedIn icon */}
                                    <svg className="person-link-icon" width="16" height="16" viewBox="0 0 24 24" fill="#0A66C2">
                                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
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
