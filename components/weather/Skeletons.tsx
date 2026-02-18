/**
 * Skeleton loading placeholders for all weather sections.
 * Shown while weather data is being fetched.
 */

function SkeletonBlock({ className }: { className?: string }) {
    return <div className={`skeleton ${className ?? ""}`} />;
}

export function CurrentWeatherSkeleton() {
    return (
        <div className="glass-card p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                <div className="flex-1 space-y-4">
                    <SkeletonBlock className="h-5 w-40" />
                    <SkeletonBlock className="h-20 w-56" />
                    <SkeletonBlock className="h-5 w-48" />
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className="glass-card p-4 space-y-2 min-w-[120px]">
                            <SkeletonBlock className="h-4 w-16" />
                            <SkeletonBlock className="h-6 w-20" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export function HourlyForecastSkeleton() {
    return (
        <div className="glass-card p-5 sm:p-6">
            <SkeletonBlock className="h-5 w-36 mb-5" />
            <div className="flex gap-3 overflow-hidden">
                {Array.from({ length: 8 }).map((_, i) => (
                    <div key={i} className="min-w-[80px] space-y-3 flex flex-col items-center">
                        <SkeletonBlock className="h-4 w-12" />
                        <SkeletonBlock className="h-8 w-8 !rounded-full" />
                        <SkeletonBlock className="h-5 w-10" />
                        <SkeletonBlock className="h-3 w-14" />
                    </div>
                ))}
            </div>
        </div>
    );
}

export function DailyForecastSkeleton() {
    return (
        <div className="glass-card p-5 sm:p-6">
            <SkeletonBlock className="h-5 w-36 mb-5" />
            <div className="space-y-3">
                {Array.from({ length: 7 }).map((_, i) => (
                    <div key={i} className="flex items-center gap-4">
                        <SkeletonBlock className="h-5 w-20" />
                        <SkeletonBlock className="h-8 w-8 !rounded-full" />
                        <SkeletonBlock className="h-4 flex-1" />
                        <SkeletonBlock className="h-5 w-16" />
                    </div>
                ))}
            </div>
        </div>
    );
}

export function HighlightsSkeleton() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="glass-card p-5 space-y-3">
                    <SkeletonBlock className="h-4 w-24" />
                    <SkeletonBlock className="h-8 w-32" />
                    <SkeletonBlock className="h-3 w-20" />
                </div>
            ))}
        </div>
    );
}
