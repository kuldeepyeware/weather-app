import { WeatherData } from "@/lib/types";

interface WeatherFooterProps {
    weather: WeatherData;
}

export default function WeatherFooter({ weather }: WeatherFooterProps) {
    return (
        <footer className="text-center text-[10px] sm:text-xs text-text-muted pb-4 space-y-1 px-4">
            <p>
                Coordinates: {weather.latitude.toFixed(4)}°N,{" "}
                {weather.longitude.toFixed(4)}°E
                <span className="mx-1.5 sm:mx-2">•</span>
                Elevation: {weather.elevation}m
                <span className="mx-1.5 sm:mx-2">•</span>
                Timezone: {weather.timezone} ({weather.timezone_abbreviation})
            </p>
            <p>
                Data generated in {weather.generationtime_ms.toFixed(1)}ms
                <span className="mx-1.5 sm:mx-2">•</span>
                Powered by{" "}
                <a
                    href="https://open-meteo.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline"
                >
                    Open-Meteo
                </a>
                {weather._dataSource && (
                    <span className="block mt-1 text-warning font-medium">
                        ⚠️ Using fallback data from {weather._dataSource}
                    </span>
                )}
            </p>
        </footer>
    );
}
