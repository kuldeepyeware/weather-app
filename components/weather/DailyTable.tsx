import { WeatherData } from "@/lib/types";
import { formatDay, formatDuration, uvLabel } from "@/lib/utils";

interface DailyTableProps {
    weather: WeatherData;
}

export default function DailyTable({ weather }: DailyTableProps) {
    const { daily, daily_units } = weather;

    return (
        <section className="glass-card p-5 sm:p-6">
            <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4 sm:mb-5">
                Daily Breakdown
            </h2>

            {/* Mobile: card layout */}
            <div className="sm:hidden space-y-2">
                {daily.time.map((day, i) => {
                    const uvInfo = uvLabel(daily.uv_index_max[i]);
                    return (
                        <div key={day} className="glass-card p-3 space-y-2">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium text-foreground">
                                    {formatDay(day)}
                                </span>
                                <span className="text-sm font-bold text-foreground">
                                    {Math.round(daily.temperature_2m_max[i])}° / {Math.round(daily.temperature_2m_min[i])}°
                                </span>
                            </div>
                            <div className="grid grid-cols-3 gap-2 text-xs text-text-secondary">
                                <div>
                                    <span className="text-text-muted block">Feels</span>
                                    {Math.round(daily.apparent_temperature_max[i])}° / {Math.round(daily.apparent_temperature_min[i])}°
                                </div>
                                <div>
                                    <span className="text-text-muted block">Rain</span>
                                    {daily.rain_sum[i]} {daily_units.rain_sum}
                                </div>
                                <div>
                                    <span className="text-text-muted block">Snow</span>
                                    {daily.snowfall_sum[i]} {daily_units.snowfall_sum}
                                </div>
                                <div>
                                    <span className="text-text-muted block">UV Max</span>
                                    <span className={uvInfo.color}>{daily.uv_index_max[i].toFixed(1)}</span>
                                </div>
                                <div>
                                    <span className="text-text-muted block">Wind</span>
                                    {daily.wind_speed_10m_max[i]} {daily_units.wind_speed_10m_max}
                                </div>
                                <div>
                                    <span className="text-text-muted block">Sun</span>
                                    {formatDuration(daily.sunshine_duration[i])}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Desktop: table layout */}
            <div className="hidden sm:block overflow-x-auto scrollbar-hide">
                <table className="w-full text-sm min-w-[720px]">
                    <thead>
                        <tr className="text-text-muted text-xs uppercase tracking-wider border-b border-card-border">
                            <th className="text-left py-3 px-2 font-medium">Day</th>
                            <th className="text-center py-3 px-2 font-medium">High / Low</th>
                            <th className="text-center py-3 px-2 font-medium">Feels Like</th>
                            <th className="text-center py-3 px-2 font-medium">Rain</th>
                            <th className="text-center py-3 px-2 font-medium">Snow</th>
                            <th className="text-center py-3 px-2 font-medium">UV Max</th>
                            <th className="text-center py-3 px-2 font-medium">Wind Max</th>
                            <th className="text-center py-3 px-2 font-medium">Sunshine</th>
                        </tr>
                    </thead>
                    <tbody>
                        {daily.time.map((day, i) => {
                            const uvInfo = uvLabel(daily.uv_index_max[i]);
                            return (
                                <tr
                                    key={day}
                                    className="border-b border-card-border/50 hover:bg-card-hover transition-colors"
                                >
                                    <td className="py-2.5 px-2 text-text-secondary">
                                        {formatDay(day)}
                                    </td>
                                    <td className="py-2.5 px-2 text-center font-medium text-foreground">
                                        {Math.round(daily.temperature_2m_max[i])}° / {Math.round(daily.temperature_2m_min[i])}°
                                    </td>
                                    <td className="py-2.5 px-2 text-center text-text-secondary">
                                        {Math.round(daily.apparent_temperature_max[i])}° / {Math.round(daily.apparent_temperature_min[i])}°
                                    </td>
                                    <td className="py-2.5 px-2 text-center text-text-secondary">
                                        {daily.rain_sum[i]} {daily_units.rain_sum}
                                    </td>
                                    <td className="py-2.5 px-2 text-center text-text-secondary">
                                        {daily.snowfall_sum[i]} {daily_units.snowfall_sum}
                                    </td>
                                    <td className="py-2.5 px-2 text-center">
                                        <span className={uvInfo.color}>
                                            {daily.uv_index_max[i].toFixed(1)}
                                        </span>
                                    </td>
                                    <td className="py-2.5 px-2 text-center text-text-secondary">
                                        {daily.wind_speed_10m_max[i]} {daily_units.wind_speed_10m_max}
                                    </td>
                                    <td className="py-2.5 px-2 text-center text-text-secondary">
                                        {formatDuration(daily.sunshine_duration[i])}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </section>
    );
}
