import { WeatherData, DailyWeather, getWeatherInfo } from "@/lib/types";
import { GeocodingResult } from "@/lib/types";
import { windDirectionLabel } from "@/lib/utils";

interface CurrentWeatherProps {
    weather: WeatherData;
    selectedCity: GeocodingResult;
}

export default function CurrentWeather({ weather, selectedCity }: CurrentWeatherProps) {
    const weatherInfo = getWeatherInfo(
        weather.current.weather_code,
        weather.current.is_day
    );

    return (
        <section className="glass-card p-5 sm:p-8 lg:p-10">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 lg:gap-8">
                {/* Left: Main Weather Info */}
                <div className="flex-1 min-w-0">
                    {/* Location & Date */}
                    <p className="text-text-secondary text-sm mb-1 truncate">
                        {selectedCity.name}
                        {selectedCity.admin1 ? `, ${selectedCity.admin1}` : ""}
                        <span className="mx-2 text-text-muted">•</span>
                        <span className="text-text-muted">
                            {new Date(weather.current.time).toLocaleDateString([], {
                                weekday: "long",
                                month: "long",
                                day: "numeric",
                            })}
                        </span>
                    </p>

                    {/* Temperature & Icon */}
                    <div className="flex items-center gap-3 sm:gap-4 mt-3">
                        <span className="text-5xl sm:text-6xl lg:text-7xl leading-none shrink-0">
                            {weatherInfo.icon}
                        </span>
                        <div>
                            <p className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter text-foreground">
                                {Math.round(weather.current.temperature_2m)}°
                            </p>
                            <p className="text-text-secondary text-sm mt-1">
                                {weatherInfo.description}
                            </p>
                        </div>
                    </div>

                    {/* Feels Like & High/Low */}
                    <p className="text-text-secondary text-sm mt-4">
                        Feels like{" "}
                        <span className="text-foreground font-medium">
                            {Math.round(weather.current.apparent_temperature)}°
                        </span>
                        <span className="mx-2 text-text-muted">•</span>
                        H:{" "}
                        <span className="text-foreground font-medium">
                            {Math.round(weather.daily.temperature_2m_max[0])}°
                        </span>
                        {" / "}
                        L:{" "}
                        <span className="text-foreground font-medium">
                            {Math.round(weather.daily.temperature_2m_min[0])}°
                        </span>
                    </p>
                </div>

                {/* Right: Quick Stats Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 lg:w-[480px] shrink-0">
                    <StatCard
                        icon="💧"
                        label="Humidity"
                        value={`${weather.current.relative_humidity_2m}`}
                        unit="%"
                        progress={weather.current.relative_humidity_2m}
                        progressColor="from-blue-400 to-blue-600"
                    />
                    <StatCard
                        icon="💨"
                        label="Wind"
                        value={`${weather.current.wind_speed_10m}`}
                        unit={weather.current_units.wind_speed_10m}
                        sub={windDirectionLabel(weather.current.wind_direction_10m)}
                    />
                    <StatCard
                        icon="🌬️"
                        label="Gusts"
                        value={`${weather.current.wind_gusts_10m}`}
                        unit={weather.current_units.wind_gusts_10m}
                    />
                    <StatCard
                        icon="🌡️"
                        label="Pressure"
                        value={`${Math.round(weather.current.pressure_msl)}`}
                        unit={weather.current_units.pressure_msl}
                    />
                    <StatCard
                        icon="☁️"
                        label="Cloud Cover"
                        value={`${weather.current.cloud_cover}`}
                        unit="%"
                        progress={weather.current.cloud_cover}
                        progressColor="from-slate-400 to-slate-500"
                    />
                    <StatCard
                        icon="🌧️"
                        label="Precipitation"
                        value={`${weather.current.precipitation}`}
                        unit={weather.current_units.precipitation}
                    />
                </div>
            </div>
        </section>
    );
}

// ─── Stat Card Sub-Component ────────────────────────────────────────

interface StatCardProps {
    icon: string;
    label: string;
    value: string;
    unit: string;
    sub?: string;
    progress?: number;
    progressColor?: string;
}

function StatCard({ icon, label, value, unit, sub, progress, progressColor }: StatCardProps) {
    return (
        <div className="glass-card p-3 sm:p-4 group hover:scale-[1.02] transition-transform duration-200">
            <div className="flex items-center gap-1.5 mb-2">
                <span className="text-sm">{icon}</span>
                <span className="text-[11px] sm:text-xs text-text-muted uppercase tracking-wider font-medium">
                    {label}
                </span>
            </div>

            <p className="text-lg sm:text-xl font-bold text-foreground leading-tight">
                {value}
                <span className="text-xs sm:text-sm font-normal text-text-secondary ml-1">
                    {unit}
                </span>
            </p>

            {sub && (
                <p className="text-[11px] text-text-secondary mt-1">{sub}</p>
            )}

            {/* Progress bar for percentage values */}
            {progress !== undefined && (
                <div className="mt-2 h-1 w-full bg-card-border rounded-full overflow-hidden">
                    <div
                        className={`h-full rounded-full bg-gradient-to-r ${progressColor ?? "from-accent/60 to-accent"} transition-all duration-500`}
                        style={{ width: `${Math.min(progress, 100)}%` }}
                    />
                </div>
            )}
        </div>
    );
}
