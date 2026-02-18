import { getWeatherInfo } from "@/lib/types";
import { formatTime } from "@/lib/utils";

interface HourlySlice {
    time: string[];
    temperature_2m: number[];
    weather_code: number[];
    precipitation_probability: number[];
    is_day: number[];
}

interface HourlyForecastProps {
    hourlySlice: HourlySlice;
}

export default function HourlyForecast({ hourlySlice }: HourlyForecastProps) {
    return (
        <section className="glass-card p-5 sm:p-6">
            <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4 sm:mb-5">
                24-Hour Forecast
            </h2>

            <div className="flex gap-1.5 sm:gap-2 overflow-x-auto scrollbar-hide pb-2 -mx-1 px-1">
                {hourlySlice.time.map((t, i) => {
                    const info = getWeatherInfo(
                        hourlySlice.weather_code[i],
                        hourlySlice.is_day[i]
                    );
                    const isNow = i === 0;

                    return (
                        <div
                            key={t}
                            className={`min-w-[64px] sm:min-w-[76px] flex flex-col items-center gap-1.5 sm:gap-2 py-2.5 sm:py-3 px-1.5 sm:px-2 rounded-xl transition-all duration-200 shrink-0 ${isNow
                                    ? "bg-accent-soft border border-accent/20 shadow-sm shadow-accent/10"
                                    : "hover:bg-card-hover"
                                }`}
                        >
                            <span
                                className={`text-[10px] sm:text-xs font-medium ${isNow ? "text-accent" : "text-text-muted"
                                    }`}
                            >
                                {isNow ? "Now" : formatTime(t)}
                            </span>
                            <span className="text-lg sm:text-xl">{info.icon}</span>
                            <span className="text-xs sm:text-sm font-semibold text-foreground">
                                {Math.round(hourlySlice.temperature_2m[i])}°
                            </span>
                            {hourlySlice.precipitation_probability[i] > 0 && (
                                <span className="text-[9px] sm:text-[10px] text-accent font-medium">
                                    💧 {hourlySlice.precipitation_probability[i]}%
                                </span>
                            )}
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
