const CDN_BASE_URL = "https://cdn.playhive.com";

export function getCosmeticIconUrl(name: string, type: string) {
  return `${CDN_BASE_URL}/avatars/${type}-${name
    .toLowerCase()
    .replace(/[^a-z\s]/g, "")
    .replace(/\W/g, "-")}.png`;
}

export function normalizeParam(
  value: number | undefined,
  defaultValue: number | undefined,
  minValue?: number,
  maxValue?: number,
  integer = true,
): number | undefined {
  const resolved = value === undefined || !Number.isFinite(value) ? defaultValue : value;
  if (resolved === undefined || !Number.isFinite(resolved)) return undefined;

  const normalized = integer ? Math.floor(resolved) : resolved;
  return Math.min(Math.max(normalized, minValue ?? -Infinity), maxValue ?? Infinity);
}
