import { WeatherData, HourlyWeather } from "@/lib/types";
import { formatTime, uvLabel } from "@/lib/utils";

interface HourlySlice {
    time: string[];
    temperature_2m: number[];
    relative_humidity_2m: number[];
    wind_speed_10m: number[];
    uv_index: number[];
    visibility: number[];
    precipitation_probability: number[];
}

interface HourlyTableProps {
    weather: WeatherData;
    hourlySlice: HourlySlice;
}

export default function HourlyTable({ weather, hourlySlice }: HourlyTableProps) {
    return (
        <section className="glass-card p-5 sm:p-6">
            <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4 sm:mb-5">
                Detailed Hourly Data
            </h2>

            {/* Mobile: card layout */}
            <div className="sm:hidden space-y-2">
                {hourlySlice.time.slice(0, 12).map((t, i) => {
                    const startIdx = weather.hourly.time.indexOf(t);
                    const uvInfo = uvLabel(hourlySlice.uv_index[i]);
                    return (
                        <div key={t} className="glass-card p-3 space-y-2">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium text-foreground">
                                    {i === 0 ? "Now" : formatTime(t)}
                                </span>
                                <span className="text-sm font-bold text-foreground">
                                    {Math.round(hourlySlice.temperature_2m[i])}°
                                </span>
                            </div>
                            <div className="grid grid-cols-3 gap-2 text-xs text-text-secondary">
                                <div>
                                    <span className="text-text-muted block">Feels</span>
                                    {Math.round(weather.hourly.apparent_temperature[startIdx])}°
                                </div>
                                <div>
                                    <span className="text-text-muted block">Humidity</span>
                                    {hourlySlice.relative_humidity_2m[i]}%
                                </div>
                                <div>
                                    <span className="text-text-muted block">Wind</span>
                                    {hourlySlice.wind_speed_10m[i]} {weather.hourly_units.wind_speed_10m}
                                </div>
                                <div>
                                    <span className="text-text-muted block">UV</span>
                                    <span className={uvInfo.color}>{hourlySlice.uv_index[i].toFixed(1)}</span>
                                </div>
                                <div>
                                    <span className="text-text-muted block">Visibility</span>
                                    {(hourlySlice.visibility[i] / 1000).toFixed(1)} km
                                </div>
                                <div>
                                    <span className="text-text-muted block">Rain</span>
                                    <span className="text-accent">{hourlySlice.precipitation_probability[i]}%</span>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Desktop: table layout */}
            <div className="hidden sm:block overflow-x-auto scrollbar-hide">
                <table className="w-full text-sm min-w-[640px]">
                    <thead>
                        <tr className="text-text-muted text-xs uppercase tracking-wider border-b border-card-border">
                            <th className="text-left py-3 px-2 font-medium">Time</th>
                            <th className="text-center py-3 px-2 font-medium">Temp</th>
                            <th className="text-center py-3 px-2 font-medium">Feels</th>
                            <th className="text-center py-3 px-2 font-medium">Humidity</th>
                            <th className="text-center py-3 px-2 font-medium">Wind</th>
                            <th className="text-center py-3 px-2 font-medium">UV</th>
                            <th className="text-center py-3 px-2 font-medium">Visibility</th>
                            <th className="text-center py-3 px-2 font-medium">Rain %</th>
                        </tr>
                    </thead>
                    <tbody>
                        {hourlySlice.time.slice(0, 12).map((t, i) => {
                            const startIdx = weather.hourly.time.indexOf(t);
                            const uvInfo = uvLabel(hourlySlice.uv_index[i]);
                            return (
                                <tr
                                    key={t}
                                    className="border-b border-card-border/50 hover:bg-card-hover transition-colors"
                                >
                                    <td className="py-2.5 px-2 text-text-secondary">
                                        {i === 0 ? "Now" : formatTime(t)}
                                    </td>
                                    <td className="py-2.5 px-2 text-center font-medium text-foreground">
                                        {Math.round(hourlySlice.temperature_2m[i])}°
                                    </td>
                                    <td className="py-2.5 px-2 text-center text-text-secondary">
                                        {Math.round(weather.hourly.apparent_temperature[startIdx])}°
                                    </td>
                                    <td className="py-2.5 px-2 text-center text-text-secondary">
                                        {hourlySlice.relative_humidity_2m[i]}%
                                    </td>
                                    <td className="py-2.5 px-2 text-center text-text-secondary">
                                        {hourlySlice.wind_speed_10m[i]} {weather.hourly_units.wind_speed_10m}
                                    </td>
                                    <td className="py-2.5 px-2 text-center">
                                        <span className={uvInfo.color}>
                                            {hourlySlice.uv_index[i].toFixed(1)}
                                        </span>
                                    </td>
                                    <td className="py-2.5 px-2 text-center text-text-secondary">
                                        {(hourlySlice.visibility[i] / 1000).toFixed(1)} km
                                    </td>
                                    <td className="py-2.5 px-2 text-center text-accent">
                                        {hourlySlice.precipitation_probability[i]}%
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
