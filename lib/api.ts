
import { GeocodingResponse, WeatherData } from "./types";
import { fetchMetNoWeather } from "./api-fallback";

const GEOCODING_BASE = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_BASE = "https://api.open-meteo.com/v1/forecast";

export async function searchCities(query: string): Promise<GeocodingResponse> {
  const url = `${GEOCODING_BASE}?name=${encodeURIComponent(
    query
  )}&count=5&language=en&format=json`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to search cities");
  return res.json();
}

const HOURLY_PARAMS = [
  "temperature_2m",
  "relative_humidity_2m",
  "apparent_temperature",
  "precipitation_probability",
  "precipitation",
  "weather_code",
  "cloud_cover",
  "visibility",
  "wind_speed_10m",
  "wind_direction_10m",
  "uv_index",
  "is_day",
].join(",");

const DAILY_PARAMS = [
  "weather_code",
  "temperature_2m_max",
  "temperature_2m_min",
  "apparent_temperature_max",
  "apparent_temperature_min",
  "sunrise",
  "sunset",
  "daylight_duration",
  "sunshine_duration",
  "uv_index_max",
  "precipitation_sum",
  "rain_sum",
  "showers_sum",
  "snowfall_sum",
  "precipitation_hours",
  "precipitation_probability_max",
  "wind_speed_10m_max",
  "wind_gusts_10m_max",
  "wind_direction_10m_dominant",
].join(",");

const CURRENT_PARAMS = [
  "temperature_2m",
  "relative_humidity_2m",
  "apparent_temperature",
  "is_day",
  "precipitation",
  "rain",
  "showers",
  "snowfall",
  "weather_code",
  "cloud_cover",
  "pressure_msl",
  "surface_pressure",
  "wind_speed_10m",
  "wind_direction_10m",
  "wind_gusts_10m",
].join(",");

export async function fetchWeather(
  latitude: number,
  longitude: number,
  timezone: string = "auto"
): Promise<WeatherData> {
  try {
    // 1. Try Primary API (Open-Meteo)
    const url =
      `${FORECAST_BASE}?latitude=${latitude}&longitude=${longitude}` +
      `&current=${CURRENT_PARAMS}` +
      `&hourly=${HOURLY_PARAMS}` +
      `&daily=${DAILY_PARAMS}` +
      `&timezone=${encodeURIComponent(timezone)}` +
      `&forecast_days=7`;

    const res = await fetch(url);

    if (!res.ok) throw new Error(`Open-Meteo API error: ${res.statusText}`);

    return await res.json();

  } catch (err) {
    console.warn("Primary weather API failed, switching to fallback...", err);
    
    // 2. Try Fallback API (Met.no)
    try {
      return await fetchMetNoWeather(latitude, longitude, timezone);
    } catch (fallbackErr) {
      console.error("Fallback market API also failed", fallbackErr);
      throw new Error("All weather services are currently unavailable.");
    }
  }
}
