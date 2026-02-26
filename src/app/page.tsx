"use client";

import { useState, useMemo, useCallback } from "react";
import MapLibreWorldMap from "@/components/MapLibreWorldMap";
import Sidebar from "@/components/sidebar";
import CityPanel from "@/components/city-panel";
import { DUMMY_PROFILES, USER_CITY } from "@/lib/dummy-data";
import { CityGroup } from "@/lib/types";
import {
  groupByCity,
  filterProfiles,
  getUniqueCategories,
  getUniqueCities,
} from "@/lib/utils";

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [city, setCity] = useState("All");
  const [selectedCity, setSelectedCity] = useState<CityGroup | null>(null);

  const allProfiles = DUMMY_PROFILES;

  const filteredProfiles = useMemo(
    () => filterProfiles(allProfiles, search, category, city),
    [allProfiles, search, category, city]
  );

  const cityGroups = useMemo(
    () => groupByCity(filteredProfiles),
    [filteredProfiles]
  );

  const categories = useMemo(
    () => getUniqueCategories(allProfiles),
    [allProfiles]
  );

  const cities = useMemo(
    () => getUniqueCities(allProfiles),
    [allProfiles]
  );

  const handleCityClick = useCallback((cityGroup: CityGroup) => {
    setSelectedCity((prev) =>
      prev?.city === cityGroup.city ? null : cityGroup
    );
  }, []);

  const handleClosePanel = useCallback(() => {
    setSelectedCity(null);
  }, []);

  return (
    <main className="app-container">
      {/* Background gradient effects */}
      <div className="bg-gradient-1" />
      <div className="bg-gradient-2" />
      <div className="bg-gradient-3" />

      {/* Sidebar */}
      <Sidebar
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={setCategory}
        city={city}
        onCityChange={setCity}
        categories={categories}
        cities={cities}
        totalProfiles={allProfiles.length}
        filteredCount={filteredProfiles.length}
        totalCities={cityGroups.length}
      />

      {/* Map */}
      <div className="map-wrapper">
        <MapLibreWorldMap
          cityGroups={cityGroups}
          userCity={USER_CITY}
          onCityClick={handleCityClick}
          selectedCity={selectedCity}
        />
      </div>

      {/* City drill-down panel */}
      <CityPanel cityGroup={selectedCity} onClose={handleClosePanel} />
    </main>
  );
}
