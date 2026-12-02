export function formatLocation(rawLocation: string): string {
  if (!rawLocation) return '';

  const parts = rawLocation
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean);

  if (parts.length === 2) {
    return `${parts[1]}, ${parts[0]}`;
  }

  return rawLocation;
}