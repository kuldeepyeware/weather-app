import { WeatherData, getWeatherInfo } from "@/lib/types";
import { formatTime, formatDuration, windDirectionLabel, uvLabel } from "@/lib/utils";

interface HighlightsProps {
    weather: WeatherData;
}

export default function Highlights({ weather }: HighlightsProps) {
    const daily = weather.daily;
    const current = weather.current;
    const uv = daily.uv_index_max[0];
    const uvInfo = uvLabel(uv);

    return (
        <section>
            <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4">
                Today&apos;s Highlights
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                {/* UV Index */}
                <HighlightCard icon="☀️" title="UV Index">
                    <p className="text-2xl sm:text-3xl font-bold text-foreground">
                        {uv.toFixed(1)}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                        <div className="flex-1 h-1.5 bg-card-border rounded-full overflow-hidden">
                            <div
                                className="h-full rounded-full bg-gradient-to-r from-success via-warning to-danger transition-all"
                                style={{ width: `${Math.min((uv / 12) * 100, 100)}%` }}
                            />
                        </div>
                        <span className={`text-xs font-semibold ${uvInfo.color}`}>
                            {uvInfo.text}
                        </span>
                    </div>
                </HighlightCard>

                {/* Sunrise & Sunset */}
                <HighlightCard icon="🌅" title="Sunrise & Sunset">
                    <div className="flex items-center justify-between gap-2">
                        <div className="text-center flex-1">
                            <span className="text-lg sm:text-xl">🌅</span>
                            <p className="text-base sm:text-lg font-semibold text-foreground mt-1">
                                {formatTime(daily.sunrise[0])}
                            </p>
                            <p className="text-[10px] sm:text-xs text-text-muted">Sunrise</p>
                        </div>
                        <div className="h-px flex-1 bg-gradient-to-r from-warning/30 via-warning/60 to-[#ff6b6b]/30 rounded" />
                        <div className="text-center flex-1">
                            <span className="text-lg sm:text-xl">🌇</span>
                            <p className="text-base sm:text-lg font-semibold text-foreground mt-1">
                                {formatTime(daily.sunset[0])}
                            </p>
                            <p className="text-[10px] sm:text-xs text-text-muted">Sunset</p>
                        </div>
                    </div>
                    <p className="text-[10px] sm:text-xs text-text-muted mt-3 text-center">
                        Daylight: {formatDuration(daily.daylight_duration[0])}
                        <span className="mx-1.5">•</span>
                        Sunshine: {formatDuration(daily.sunshine_duration[0])}
                    </p>
                </HighlightCard>

                {/* Wind */}
                <HighlightCard icon="💨" title="Wind">
                    <p className="text-2xl sm:text-3xl font-bold text-foreground">
                        {daily.wind_speed_10m_max[0]}
                        <span className="text-sm font-normal text-text-secondary ml-1">
                            {weather.daily_units.wind_speed_10m_max}
                        </span>
                    </p>
                    <p className="text-xs text-text-secondary mt-1.5">
                        Gusts up to {daily.wind_gusts_10m_max[0]}{" "}
                        {weather.daily_units.wind_gusts_10m_max}
                        <span className="mx-1">•</span>
                        {windDirectionLabel(daily.wind_direction_10m_dominant[0])}
                    </p>
                </HighlightCard>

                {/* Precipitation */}
                <HighlightCard icon="🌧️" title="Precipitation">
                    <p className="text-2xl sm:text-3xl font-bold text-foreground">
                        {daily.precipitation_sum[0]}
                        <span className="text-sm font-normal text-text-secondary ml-1">
                            {weather.daily_units.precipitation_sum}
                        </span>
                    </p>
                    <p className="text-xs text-text-secondary mt-1.5">
                        {daily.precipitation_hours[0]}h of precipitation
                        <span className="mx-1">•</span>
                        {daily.precipitation_probability_max[0]}% max chance
                    </p>
                </HighlightCard>

                {/* Rain & Snow */}
                <HighlightCard icon="💦" title="Rain & Snow">
                    <p className="text-2xl sm:text-3xl font-bold text-foreground">
                        {daily.rain_sum[0]}
                        <span className="text-sm font-normal text-text-secondary ml-1">
                            {weather.daily_units.rain_sum} rain
                        </span>
                    </p>
                    <p className="text-xs text-text-secondary mt-1.5">
                        {daily.snowfall_sum[0] > 0
                            ? `${daily.snowfall_sum[0]} ${weather.daily_units.snowfall_sum} snowfall`
                            : "No snowfall"}
                    </p>
                </HighlightCard>

                {/* Surface Pressure */}
                <HighlightCard icon="🌡️" title="Surface Pressure">
                    <p className="text-2xl sm:text-3xl font-bold text-foreground">
                        {Math.round(current.surface_pressure)}
                        <span className="text-sm font-normal text-text-secondary ml-1">
                            {weather.current_units.surface_pressure}
                        </span>
                    </p>
                    <p className="text-xs text-text-secondary mt-1.5">
                        Sea level: {Math.round(current.pressure_msl)}{" "}
                        {weather.current_units.pressure_msl}
                    </p>
                </HighlightCard>
            </div>
        </section>
    );
}

// ─── Reusable Highlight Card ────────────────────────────────────────

function HighlightCard({
    icon,
    title,
    children,
}: {
    icon: string;
    title: string;
    children: React.ReactNode;
}) {
    return (
        <div className="glass-card p-4 sm:p-5">
            <p className="text-[11px] sm:text-xs text-text-muted uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <span>{icon}</span>
                {title}
            </p>
            {children}
        </div>
    );
}
