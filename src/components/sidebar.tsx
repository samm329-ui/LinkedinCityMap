"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface SidebarProps {
    search: string;
    onSearchChange: (val: string) => void;
    category: string;
    onCategoryChange: (val: string) => void;
    city: string;
    onCityChange: (val: string) => void;
    categories: string[];
    cities: string[];
    totalProfiles: number;
    filteredCount: number;
    totalCities: number;
}

export default function Sidebar({
    search,
    onSearchChange,
    category,
    onCategoryChange,
    city,
    onCityChange,
    categories,
    cities,
    totalProfiles,
    filteredCount,
    totalCities,
}: SidebarProps) {
    const [isOpen, setIsOpen] = useState(true);

    return (
        <>
            {/* Mobile toggle button */}
            <button
                className="sidebar-toggle"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle sidebar"
            >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    {isOpen ? (
                        <path d="M18 6L6 18M6 6l12 12" />
                    ) : (
                        <path d="M3 12h18M3 6h18M3 18h18" />
                    )}
                </svg>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.aside
                        className="sidebar"
                        initial={{ x: -320, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -320, opacity: 0 }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    >
                        {/* Header — LinkedIn branding */}
                        <div className="sidebar-header">
                            <div className="sidebar-logo">
                                <div className="logo-icon">
                                    {/* LinkedIn "in" logo */}
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                    </svg>
                                </div>
                                <div>
                                    <h1 className="sidebar-title">LinkedIn City Map</h1>
                                    <p className="sidebar-subtitle">Network Visualization</p>
                                </div>
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="stats-row">
                            <div className="stat-card">
                                <span className="stat-value">{filteredCount}</span>
                                <span className="stat-label">Contacts</span>
                            </div>
                            <div className="stat-card">
                                <span className="stat-value">{totalCities}</span>
                                <span className="stat-label">Cities</span>
                            </div>
                            <div className="stat-card">
                                <span className="stat-value">{categories.length - 1}</span>
                                <span className="stat-label">Categories</span>
                            </div>
                        </div>

                        {/* Search — combined name + city */}
                        <div className="filter-section">
                            <label className="filter-label">Search</label>
                            <div className="search-input-wrapper">
                                <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="11" cy="11" r="8" />
                                    <path d="M21 21l-4.35-4.35" />
                                </svg>
                                <input
                                    type="text"
                                    className="search-input"
                                    placeholder="Search name, title, or city..."
                                    value={search}
                                    onChange={(e) => onSearchChange(e.target.value)}
                                />
                                {search && (
                                    <button className="clear-btn" onClick={() => onSearchChange("")} aria-label="Clear search">
                                        ×
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Category Filter */}
                        <div className="filter-section">
                            <label className="filter-label">Category</label>
                            <select className="filter-select" value={category} onChange={(e) => onCategoryChange(e.target.value)}>
                                {categories.map((cat) => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>

                        {/* City Filter */}
                        <div className="filter-section">
                            <label className="filter-label">City</label>
                            <select className="filter-select" value={city} onChange={(e) => onCityChange(e.target.value)}>
                                {cities.map((c) => (
                                    <option key={c} value={c}>{c}</option>
                                ))}
                            </select>
                        </div>

                        {/* Active filters */}
                        {(search || category !== "All" || city !== "All") && (
                            <div className="active-filters">
                                <div className="active-filters-header">
                                    <span className="filter-label">Active Filters</span>
                                    <button
                                        className="clear-all-btn"
                                        onClick={() => { onSearchChange(""); onCategoryChange("All"); onCityChange("All"); }}
                                    >
                                        Clear all
                                    </button>
                                </div>
                                <div className="filter-tags">
                                    {search && (
                                        <span className="filter-tag">
                                            &quot;{search}&quot;
                                            <button onClick={() => onSearchChange("")}>×</button>
                                        </span>
                                    )}
                                    {category !== "All" && (
                                        <span className="filter-tag">
                                            {category}
                                            <button onClick={() => onCategoryChange("All")}>×</button>
                                        </span>
                                    )}
                                    {city !== "All" && (
                                        <span className="filter-tag">
                                            {city}
                                            <button onClick={() => onCityChange("All")}>×</button>
                                        </span>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Results indicator */}
                        {filteredCount !== totalProfiles && (
                            <div className="results-indicator">
                                Showing {filteredCount} of {totalProfiles} contacts
                            </div>
                        )}
                    </motion.aside>
                )}
            </AnimatePresence>
        </>
    );
}
