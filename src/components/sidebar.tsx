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
                <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                >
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
                        {/* Header */}
                        <div className="sidebar-header">
                            <div className="sidebar-logo">
                                <div className="logo-icon">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <circle cx="12" cy="12" r="10" />
                                        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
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

                        {/* Search */}
                        <div className="filter-section">
                            <label className="filter-label">Search</label>
                            <div className="search-input-wrapper">
                                <svg
                                    className="search-icon"
                                    width="16"
                                    height="16"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                >
                                    <circle cx="11" cy="11" r="8" />
                                    <path d="M21 21l-4.35-4.35" />
                                </svg>
                                <input
                                    type="text"
                                    className="search-input"
                                    placeholder="Search name or title..."
                                    value={search}
                                    onChange={(e) => onSearchChange(e.target.value)}
                                />
                                {search && (
                                    <button
                                        className="clear-btn"
                                        onClick={() => onSearchChange("")}
                                        aria-label="Clear search"
                                    >
                                        ×
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Category Filter */}
                        <div className="filter-section">
                            <label className="filter-label">Category</label>
                            <select
                                className="filter-select"
                                value={category}
                                onChange={(e) => onCategoryChange(e.target.value)}
                            >
                                {categories.map((cat) => (
                                    <option key={cat} value={cat}>
                                        {cat}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* City Filter */}
                        <div className="filter-section">
                            <label className="filter-label">City</label>
                            <select
                                className="filter-select"
                                value={city}
                                onChange={(e) => onCityChange(e.target.value)}
                            >
                                {cities.map((c) => (
                                    <option key={c} value={c}>
                                        {c}
                                    </option>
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
                                        onClick={() => {
                                            onSearchChange("");
                                            onCategoryChange("All");
                                            onCityChange("All");
                                        }}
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
