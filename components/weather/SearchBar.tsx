"use client";

import { useRef, useEffect } from "react";
import { GeocodingResult, GeocodingResponse } from "@/lib/types";

interface SearchBarProps {
    searchQuery: string;
    onSearchChange: (query: string) => void;
    isCityLoading: boolean;
    cityData: GeocodingResponse | undefined;
    isDropdownOpen: boolean;
    onDropdownToggle: (open: boolean) => void;
    onSelectCity: (city: GeocodingResult) => void;
}

export default function SearchBar({
    searchQuery,
    onSearchChange,
    isCityLoading,
    cityData,
    isDropdownOpen,
    onDropdownToggle,
    onSelectCity,
}: SearchBarProps) {
    const searchRef = useRef<HTMLDivElement>(null);

    // Close dropdown on outside click
    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
                onDropdownToggle(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [onDropdownToggle]);

    return (
        <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/70 border-b border-card-border">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center gap-3 sm:gap-4">
                {/* Brand */}
                <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
                    <span className="text-xl sm:text-2xl">⛅</span>
                    <h1 className="text-base sm:text-lg font-semibold tracking-tight text-foreground hidden sm:block">
                        Weather
                    </h1>
                </div>

                {/* Search Input */}
                <div ref={searchRef} className="relative flex-1 max-w-lg ml-auto">
                    <div className="relative">
                        <svg
                            className="absolute left-3 sm:left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            <circle cx="11" cy="11" r="8" />
                            <path d="m21 21-4.35-4.35" />
                        </svg>
                        <input
                            type="text"
                            placeholder="Search for a city…"
                            value={searchQuery}
                            onChange={(e) => {
                                onSearchChange(e.target.value);
                                onDropdownToggle(true);
                            }}
                            onFocus={() => onDropdownToggle(true)}
                            className="w-full pl-9 sm:pl-10 pr-4 py-2 sm:py-2.5 rounded-xl bg-card-bg border border-card-border text-foreground placeholder:text-text-muted text-sm focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/25 transition-all"
                        />
                        {isCityLoading && searchQuery.length >= 2 && (
                            <div className="absolute right-3 sm:right-3.5 top-1/2 -translate-y-1/2">
                                <div className="w-4 h-4 border-2 border-text-muted border-t-accent rounded-full animate-spin" />
                            </div>
                        )}
                    </div>

                    {/* Dropdown Results */}
                    {isDropdownOpen && cityData?.results && cityData.results.length > 0 && (
                        <div className="absolute top-full mt-2 w-full bg-[#151b2e] border border-card-border rounded-xl shadow-2xl overflow-hidden z-50 slide-in">
                            {cityData.results.map((city) => (
                                <button
                                    key={city.id}
                                    onClick={() => onSelectCity(city)}
                                    className="w-full text-left px-3 sm:px-4 py-2.5 sm:py-3 hover:bg-card-hover flex items-center gap-2.5 sm:gap-3 transition-colors border-b border-card-border last:border-b-0"
                                >
                                    <span className="text-sm text-text-muted shrink-0">📍</span>
                                    <div className="min-w-0 flex-1">
                                        <p className="text-sm font-medium text-foreground truncate">
                                            {city.name}
                                        </p>
                                        <p className="text-xs text-text-secondary truncate">
                                            {[city.admin1, city.country].filter(Boolean).join(", ")}
                                            {city.country_code && (
                                                <span className="ml-1.5 text-text-muted">
                                                    {city.country_code}
                                                </span>
                                            )}
                                        </p>
                                    </div>
                                    {city.population && city.population > 0 && (
                                        <span className="ml-auto text-xs text-text-muted shrink-0 hidden sm:inline">
                                            Pop: {(city.population / 1000).toFixed(0)}k
                                        </span>
                                    )}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
