// src/utils/formatTime.js
export function formatTime(minutes) {
  if (!minutes || isNaN(minutes) || minutes <= 0) return '0 min';
  if (minutes < 60) {
    return `${minutes} min`;
  }
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  if (remainingMinutes === 0) {
    return `${hours}h`;
  }
  return `${hours}h ${remainingMinutes}min`;
}
