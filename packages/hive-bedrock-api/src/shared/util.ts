const CDN_BASE_URL = "https://cdn.playhive.com";

export function getPetIconUrl(name: string) {
  // works for all pets at time of writing
  const slug = name.toLowerCase().replace(/\W/g, "-");
  return `${CDN_BASE_URL}/avatars/pet-${slug}.png`;
}

export function getMountIconUrl(name: string) {
  // works for all mounts at time of writing
  const slug = name.toLowerCase().replace(/\W/g, "-");
  return `${CDN_BASE_URL}/avatars/mount-${slug}.png`;
}

export function normalizeParam(
  value: number | undefined,
  defaultValue: number | undefined,
  minValue?: number,
  maxValue?: number,
  integer = false,
): number | undefined {
  const resolved = value === undefined || !Number.isFinite(value) ? defaultValue : value;
  if (resolved === undefined || !Number.isFinite(resolved)) return undefined;

  const normalized = integer ? Math.floor(resolved) : resolved;
  return Math.min(Math.max(normalized, minValue ?? -Infinity), maxValue ?? Infinity);
}
