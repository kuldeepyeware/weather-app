import { WeatherData, getWeatherInfo } from "@/lib/types";
import { formatDay } from "@/lib/utils";

interface DailyForecastProps {
    weather: WeatherData;
}

export default function DailyForecast({ weather }: DailyForecastProps) {
    const { daily } = weather;

    // Pre-calculate week min/max for temperature bars
    const weekMin = Math.min(...daily.temperature_2m_min.map(Math.round));
    const weekMax = Math.max(...daily.temperature_2m_max.map(Math.round));
    const range = weekMax - weekMin || 1;

    return (
        <section className="glass-card p-5 sm:p-6">
            <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4 sm:mb-5">
                7-Day Forecast
            </h2>

            <div className="space-y-0.5 sm:space-y-1">
                {daily.time.map((day, i) => {
                    const info = getWeatherInfo(daily.weather_code[i]);
                    const minTemp = Math.round(daily.temperature_2m_min[i]);
                    const maxTemp = Math.round(daily.temperature_2m_max[i]);
                    const leftPct = ((minTemp - weekMin) / range) * 100;
                    const widthPct = ((maxTemp - minTemp) / range) * 100;

                    return (
                        <div
                            key={day}
                            className="flex items-center gap-2 sm:gap-3 py-2.5 sm:py-3 px-2 sm:px-3 rounded-xl hover:bg-card-hover transition-colors"
                        >
                            {/* Day name */}
                            <span className="text-xs sm:text-sm text-text-secondary w-16 sm:w-20 shrink-0 truncate">
                                {formatDay(day)}
                            </span>

                            {/* Weather icon */}
                            <span className="text-lg sm:text-xl w-7 sm:w-8 text-center shrink-0">
                                {info.icon}
                            </span>

                            {/* Description (hidden on mobile) */}
                            <span className="text-xs text-text-muted w-20 truncate hidden md:block shrink-0">
                                {info.description}
                            </span>

                            {/* Min temp */}
                            <span className="text-xs sm:text-sm text-text-muted w-8 sm:w-10 text-right shrink-0">
                                {minTemp}°
                            </span>

                            {/* Temperature range bar */}
                            <div className="flex-1 h-1.5 bg-card-border rounded-full relative mx-1 sm:mx-2 min-w-[40px] sm:min-w-[60px]">
                                <div
                                    className="absolute h-full rounded-full bg-gradient-to-r from-accent/60 to-accent transition-all duration-300"
                                    style={{
                                        left: `${leftPct}%`,
                                        width: `${Math.max(widthPct, 8)}%`,
                                    }}
                                />
                            </div>

                            {/* Max temp */}
                            <span className="text-xs sm:text-sm font-medium text-foreground w-8 sm:w-10 text-right shrink-0">
                                {maxTemp}°
                            </span>

                            {/* Precipitation probability */}
                            {daily.precipitation_probability_max[i] > 0 ? (
                                <span className="text-[10px] sm:text-xs text-accent w-10 sm:w-12 text-right shrink-0">
                                    💧{daily.precipitation_probability_max[i]}%
                                </span>
                            ) : (
                                <span className="w-10 sm:w-12 shrink-0" />
                            )}
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
