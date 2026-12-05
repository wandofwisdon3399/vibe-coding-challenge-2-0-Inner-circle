/**
 * Date utility functions for the Sports Academy API.
 */

// Today's date as YYYY-MM-DD in Indian timezone (used for attendance and squad dates)
export function todayString() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

// Check if a date string is in the past
export function isPastDate(dateStr) {
  return dateStr < todayString();
}

// Format a date for display
export function formatDate(value) {
  if (!value) return "—";
  const date = /^\d{4}-\d{2}-\d{2}$/.test(value)
    ? new Date(`${value}T12:00:00`)
    : new Date(value);

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}