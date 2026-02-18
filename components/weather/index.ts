/**
 * Barrel export for all weather components.
 * Usage: import { SearchBar, CurrentWeather, ... } from "@/components/weather"
 */

export { default as SearchBar } from "./SearchBar";
export { default as CurrentWeather } from "./CurrentWeather";
export { default as Highlights } from "./Highlights";
export { default as HourlyForecast } from "./HourlyForecast";
export { default as DailyForecast } from "./DailyForecast";
export { default as HourlyTable } from "./HourlyTable";
export { default as DailyTable } from "./DailyTable";
export { default as WeatherFooter } from "./WeatherFooter";
export {
  CurrentWeatherSkeleton,
  HourlyForecastSkeleton,
  DailyForecastSkeleton,
  HighlightsSkeleton,
} from "./Skeletons";
