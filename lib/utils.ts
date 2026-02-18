/**
 * Shared utility functions for the weather app.
 */

/** Format an ISO time string to a short time like "2:00 PM" */
export function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

/** Format an ISO date string to a human-readable day label */
export function formatDay(iso: string): string {
  const d = new Date(iso);
  const today = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);

  if (d.toDateString() === today.toDateString()) return "Today";
  if (d.toDateString() === tomorrow.toDateString()) return "Tomorrow";
  return d.toLocaleDateString([], {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

/** Convert wind direction degrees to a compass label like "NNW" */
export function windDirectionLabel(deg: number): string {
  const dirs = [
    "N","NNE","NE","ENE","E","ESE","SE","SSE",
    "S","SSW","SW","WSW","W","WNW","NW","NNW",
  ];
  return dirs[Math.round(deg / 22.5) % 16];
}

/** Format a duration in seconds to "Xh Ym" */
export function formatDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  return `${h}h ${m}m`;
}

/** Return a human-readable label and Tailwind text-color class for a UV index */
export function uvLabel(uv: number): { text: string; color: string } {
  if (uv <= 2) return { text: "Low", color: "text-success" };
  if (uv <= 5) return { text: "Moderate", color: "text-warning" };
  if (uv <= 7) return { text: "High", color: "text-[#ff9f43]" };
  if (uv <= 10) return { text: "Very High", color: "text-danger" };
  return { text: "Extreme", color: "text-[#cc33ff]" };
}
