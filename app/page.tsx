"use client";

import { useState, useCallback } from "react";
import { useCitySearch, useWeather } from "@/hooks/useWeather";
import { GeocodingResult } from "@/lib/types";
import {
  SearchBar,
  CurrentWeather,
  Highlights,
  HourlyForecast,
  DailyForecast,
  HourlyTable,
  DailyTable,
  WeatherFooter,
  CurrentWeatherSkeleton,
  HighlightsSkeleton,
  HourlyForecastSkeleton,
  DailyForecastSkeleton,
} from "@/components/weather";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState<GeocodingResult | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const { data: cityData, isLoading: isCityLoading } = useCitySearch(searchQuery);
  const {
    data: weather,
    isLoading: isWeatherLoading,
    error: weatherError,
  } = useWeather(
    selectedCity?.latitude ?? null,
    selectedCity?.longitude ?? null,
    selectedCity?.timezone ?? "auto"
  );

  const handleSelectCity = useCallback((city: GeocodingResult) => {
    setSelectedCity(city);
    setSearchQuery(
      `${city.name}${city.admin1 ? `, ${city.admin1}` : ""}${city.country ? `, ${city.country}` : ""}`
    );
    setIsDropdownOpen(false);
  }, []);

  const handleDropdownToggle = useCallback((open: boolean) => {
    setIsDropdownOpen(open);
  }, []);

  // Slice hourly data to next 24 hours from current time
  const hourlySlice = (() => {
    if (!weather) return null;
    const now = new Date();
    const currentHourIndex = weather.hourly.time.findIndex(
      (t) => new Date(t) >= now
    );
    const startIdx = Math.max(0, currentHourIndex);
    const end = startIdx + 24;
    return {
      time: weather.hourly.time.slice(startIdx, end),
      temperature_2m: weather.hourly.temperature_2m.slice(startIdx, end),
      weather_code: weather.hourly.weather_code.slice(startIdx, end),
      precipitation_probability: weather.hourly.precipitation_probability.slice(startIdx, end),
      is_day: weather.hourly.is_day.slice(startIdx, end),
      wind_speed_10m: weather.hourly.wind_speed_10m.slice(startIdx, end),
      relative_humidity_2m: weather.hourly.relative_humidity_2m.slice(startIdx, end),
      uv_index: weather.hourly.uv_index.slice(startIdx, end),
      visibility: weather.hourly.visibility.slice(startIdx, end),
    };
  })();

  return (
    <div className="min-h-screen">
      <SearchBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isCityLoading={isCityLoading}
        cityData={cityData}
        isDropdownOpen={isDropdownOpen}
        onDropdownToggle={handleDropdownToggle}
        onSelectCity={handleSelectCity}
      />

      <main className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 py-4 sm:py-6 space-y-4 sm:space-y-6">
        {/* Empty State */}
        {!selectedCity && !isWeatherLoading && (
          <div className="flex flex-col items-center justify-center py-20 sm:py-32 text-center fade-in-up px-4">
            <span className="text-5xl sm:text-7xl mb-4 sm:mb-6">🌍</span>
            <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-2">
              Search for a city
            </h2>
            <p className="text-text-secondary text-sm sm:text-base max-w-sm">
              Type a city name above to get detailed weather forecasts including
              hourly & daily data, UV index, wind, and more.
            </p>
          </div>
        )}

        {/* Error State */}
        {weatherError && (
          <div className="glass-card p-5 sm:p-6 border-danger/30 text-center fade-in-up">
            <span className="text-3xl sm:text-4xl mb-3 block">⚠️</span>
            <p className="text-danger font-medium text-sm sm:text-base">
              Failed to load weather data
            </p>
            <p className="text-xs sm:text-sm text-text-secondary mt-1">
              Please try again or search for a different city.
            </p>
          </div>
        )}

        {/* Loading Skeletons */}
        {isWeatherLoading && selectedCity && (
          <div className="space-y-4 sm:space-y-6 fade-in-up">
            <CurrentWeatherSkeleton />
            <HighlightsSkeleton />
            <HourlyForecastSkeleton />
            <DailyForecastSkeleton />
          </div>
        )}

        {/* Weather Data */}
        {weather && !isWeatherLoading && selectedCity && (
          <div className="space-y-4 sm:space-y-6 fade-in-up">
            <CurrentWeather weather={weather} selectedCity={selectedCity} />
            <Highlights weather={weather} />
            {hourlySlice && <HourlyForecast hourlySlice={hourlySlice} />}
            <DailyForecast weather={weather} />
            {hourlySlice && (
              <HourlyTable weather={weather} hourlySlice={hourlySlice} />
            )}
            <DailyTable weather={weather} />
            <WeatherFooter weather={weather} />
          </div>
        )}
      </main>
    </div>
  );
}
