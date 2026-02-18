"use client";

import { useQuery } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { searchCities, fetchWeather } from "@/lib/api";

// Debounce hook
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

export function useCitySearch(query: string) {
  const debouncedQuery = useDebounce(query, 300);

  return useQuery({
    queryKey: ["citySearch", debouncedQuery],
    queryFn: () => searchCities(debouncedQuery),
    enabled: debouncedQuery.length >= 2,
    staleTime: 5 * 60 * 1000, // 5 min for geocoding
    gcTime: 10 * 60 * 1000,
  });
}

export function useWeather(
  latitude: number | null,
  longitude: number | null,
  timezone: string = "auto"
) {
  return useQuery({
    queryKey: ["weather", latitude, longitude],
    queryFn: () => fetchWeather(latitude!, longitude!, timezone),
    enabled: latitude !== null && longitude !== null,
    staleTime: 30 * 60 * 1000, // 30 min — API updates every few hours
    gcTime: 60 * 60 * 1000, // 1 hr garbage collection
    refetchOnWindowFocus: false,
    retry: 2,
  });
}
