import { WeatherData, WeatherUnits } from "./types";

// Met.no Compact API Response Types
interface MetNoTimeSeries {
  time: string;
  data: {
    instant: {
      details: {
        air_temperature?: number;
        relative_humidity?: number;
        wind_speed?: number;
        wind_from_direction?: number;
        cloud_area_fraction?: number;
        air_pressure_at_sea_level?: number;
        ultraviolet_index_clear_sky?: number;
      };
    };
    next_1_hours?: {
      summary: { symbol_code: string };
      details?: { precipitation_amount?: number };
    };
    next_6_hours?: {
      summary: { symbol_code: string };
      details?: { precipitation_amount?: number };
    };
  };
}

interface MetNoResponse {
  properties: {
    meta: {
      updated_at: string;
      units: Record<string, string>;
    };
    timeseries: MetNoTimeSeries[];
  };
}

// Map Met.no symbol codes to WMO codes
// See: https://api.met.no/weatherapi/weathericon/2.0/documentation
function mapMetNoSymbolToWmo(symbol: string): number {
  const base = symbol.split("_")[0]; // remove '_day', '_night', '_polartwilight'
  
  const map: Record<string, number> = {
    clearsky: 0,
    fair: 1,
    partlycloudy: 2,
    cloudy: 3,
    fog: 45,
    lightrain: 61,
    rain: 63,
    heavyrain: 65,
    lightrainshowers: 80,
    rainshowers: 81,
    heavyrainshowers: 82,
    lightsleet: 56, // closest approx
    sleet: 66,
    heavysleet: 67,
    lightsleetshowers: 56,
    sleetshowers: 66,
    heavysleetshowers: 67,
    lightsnow: 71,
    snow: 73,
    heavysnow: 75,
    lightsnowshowers: 85,
    snowshowers: 86,
    heavysnowshowers: 86, // approx
    lightrainandthunder: 95,
    rainandthunder: 95,
    heavyrainandthunder: 96, // approx
    lightrainshowersandthunder: 95,
    rainshowersandthunder: 95,
    heavyrainshowersandthunder: 96, // approx
    // ... mappings continue for sleet/snow thunder variants
  };

  return map[base] ?? 3; // default to cloudy if unknown
}

export async function fetchMetNoWeather(lat: number, lon: number, timezone: string): Promise<WeatherData> {
  // Met.no requires a unique User-Agent
  const headers = {
    "User-Agent": "WeatherApp/1.0 (github.com/weather-app-demo)",
  };

  const res = await fetch(
    `https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${lat}&lon=${lon}`,
    { headers }
  );

  if (!res.ok) {
    throw new Error(`Met.no API Error: ${res.statusText}`);
  }

  const data: MetNoResponse = await res.json();
  return transformMetNoData(data, lat, lon, timezone);
}

function transformMetNoData(
  data: MetNoResponse,
  lat: number,
  lon: number,
  timezoneStr: string
): WeatherData {
  const ts = data.properties.timeseries;
  const now = new Date();
  const utcNow = now.toISOString();

  // Find current timeseries (closest to now)
  const currentTs = ts.find(t => new Date(t.time) >= now) || ts[0];
  const currentDetails = currentTs.data.instant.details;
  const next1h = currentTs.data.next_1_hours;

  // Helper to get local date string (YYYY-MM-DD)
  const getLocalDate = (iso: string) => {
    return new Date(iso).toLocaleDateString("en-CA", { timeZone: timezoneStr });
  };

  // 1. Process Hourly Data (next 48h approx)
  const hourlyData = {
    time: [] as string[],
    temperature_2m: [] as number[],
    visible: [] as number[],
    precipitation_probability: [] as number[],
    precipitation: [] as number[],
    weather_code: [] as number[],
    cloud_cover: [] as number[],
    wind_speed_10m: [] as number[],
    wind_direction_10m: [] as number[],
    relative_humidity_2m: [] as number[], // Added missing required field
    apparent_temperature: [] as number[], // Added missing required field
    is_day: [] as number[],
    visibility: [] as number[], // Met.no doesn't provide this, will mock
    uv_index: [] as number[], // Met.no doesn't provide this usually, will mock
  };

  // 2. Process Daily Data
  // We need to aggregate hourly data by day
  const dailyHighs: Record<string, number> = {};
  const dailyLows: Record<string, number> = {};
  const dailyPrecip: Record<string, number> = {};
  const dailyCodes: Record<string, number> = {}; // store simple frequency
  const dailyWindMax: Record<string, number> = {};

  ts.forEach((t) => {
    const d = t.data.instant.details;
    const n1 = t.data.next_1_hours;
    const iso = t.time;
    const dateKey = getLocalDate(iso);

    // Populate hourly arrays
    hourlyData.time.push(iso);
    hourlyData.temperature_2m.push(d.air_temperature ?? 0);
    hourlyData.wind_speed_10m.push(d.wind_speed ?? 0);
    hourlyData.wind_direction_10m.push(d.wind_from_direction ?? 0);
    hourlyData.cloud_cover.push(d.cloud_area_fraction ?? 0);
    hourlyData.relative_humidity_2m.push(d.relative_humidity ?? 0);
    
    // Calculate apparent temp (Wind Chill / Heat Index equivalent - simplified)
    // Simple approx: temp + 0.33 * vapor_pressure - 0.7 * wind_speed - 4 (omitted for brevity, just using temp)
    hourlyData.apparent_temperature.push(d.air_temperature ?? 0); 
    
    const precip = n1?.details?.precipitation_amount ?? 0;
    hourlyData.precipitation.push(precip);
    
    // Met.no doesn't give probability, so we infer from symbol or amount
    // If precip > 0, high probability. Else low.
    hourlyData.precipitation_probability.push(precip > 0 ? 90 : 0);

    const sym = n1?.summary?.symbol_code || t.data.next_6_hours?.summary?.symbol_code || "cloudy";
    const wmo = mapMetNoSymbolToWmo(sym);
    hourlyData.weather_code.push(wmo);

    const isDay = sym.includes("day") ? 1 : 0;
    hourlyData.is_day.push(isDay);

    // Mocks for missing fields
    hourlyData.visibility.push(10000); // 10km default
    hourlyData.uv_index.push(isDay ? 5 : 0); // moderate default

    // Aggregations for Daily
    if (dailyHighs[dateKey] === undefined) {
      dailyHighs[dateKey] = -999;
      dailyLows[dateKey] = 999;
      dailyPrecip[dateKey] = 0;
      dailyWindMax[dateKey] = 0;
    }

    if (d.air_temperature !== undefined) {
      dailyHighs[dateKey] = Math.max(dailyHighs[dateKey], d.air_temperature);
      dailyLows[dateKey] = Math.min(dailyLows[dateKey], d.air_temperature);
    }
    if (d.wind_speed !== undefined) {
      dailyWindMax[dateKey] = Math.max(dailyWindMax[dateKey], d.wind_speed);
    }
    dailyPrecip[dateKey] += precip;
    
    // For weather code, take the one at noon, or just the first one seen
    if (!dailyCodes[dateKey] && new Date(iso).getHours() >= 12) {
      dailyCodes[dateKey] = wmo;
    }
  });

  // Convert daily maps to arrays
  const uniqueDays = Object.keys(dailyHighs).sort().slice(0, 7); // next 7 days

  const dailyData = {
    time: uniqueDays,
    temperature_2m_max: uniqueDays.map(d => dailyHighs[d]),
    temperature_2m_min: uniqueDays.map(d => dailyLows[d]),
    precipitation_sum: uniqueDays.map(d => dailyPrecip[d]),
    wind_speed_10m_max: uniqueDays.map(d => dailyWindMax[d]),
    weather_code: uniqueDays.map(d => dailyCodes[d] ?? 3),
    // Missing/Mocked Daily Fields
    sunrise: uniqueDays.map(_ => ""), // UI should handle empty string
    sunset: uniqueDays.map(_ => ""),
    uv_index_max: uniqueDays.map(_ => 5),
    rain_sum: uniqueDays.map(d => dailyPrecip[d]), // assume all rain
    showers_sum: uniqueDays.map(_ => 0),
    snowfall_sum: uniqueDays.map(_ => 0),
    precipitation_hours: uniqueDays.map(_ => 0),
    precipitation_probability_max: uniqueDays.map(d => dailyPrecip[d] > 0 ? 80 : 10),
    apparent_temperature_max: uniqueDays.map(d => dailyHighs[d]),
    apparent_temperature_min: uniqueDays.map(d => dailyLows[d]),
    wind_gusts_10m_max: uniqueDays.map(d => dailyWindMax[d] * 1.2), // approx gust
    wind_direction_10m_dominant: uniqueDays.map(_ => 0),
    daylight_duration: uniqueDays.map(_ => 43200), // 12h default
    sunshine_duration: uniqueDays.map(_ => 43200),
  };

  // Units
  const units: WeatherUnits = {
    temperature_2m: "°C",
    relative_humidity_2m: "%",
    wind_speed_10m: "m/s",
    precipitation: "mm",
    pressure_msl: "hPa",
  };

  return {
    latitude: lat,
    longitude: lon,
    elevation: 0,
    generationtime_ms: 0,
    utc_offset_seconds: 0,
    timezone: timezoneStr,
    timezone_abbreviation: "MOCK",
    current: {
      time: utcNow,
      interval: 3600,
      temperature_2m: currentDetails.air_temperature ?? 0,
      relative_humidity_2m: currentDetails.relative_humidity ?? 0,
      apparent_temperature: currentDetails.air_temperature ?? 0,
      is_day: (next1h?.summary?.symbol_code || "").includes("day") ? 1 : 0,
      precipitation: next1h?.details?.precipitation_amount ?? 0,
      rain: next1h?.details?.precipitation_amount ?? 0,
      showers: 0,
      snowfall: 0,
      weather_code: mapMetNoSymbolToWmo(next1h?.summary?.symbol_code || ""),
      cloud_cover: currentDetails.cloud_area_fraction ?? 0,
      pressure_msl: currentDetails.air_pressure_at_sea_level ?? 0,
      surface_pressure: currentDetails.air_pressure_at_sea_level ?? 0,
      wind_speed_10m: currentDetails.wind_speed ?? 0,
      wind_direction_10m: currentDetails.wind_from_direction ?? 0,
      wind_gusts_10m: (currentDetails.wind_speed ?? 0) * 1.2,
    },
    current_units: units,
    hourly: hourlyData,
    hourly_units: units,
    daily: dailyData,
    daily_units: units,
    _dataSource: "Met.no (Fallback)", 
  };
}
