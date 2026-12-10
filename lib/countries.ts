import { TIMEZONE_TO_COUNTRY } from "@/lib/timezone-country";

export interface CountryData {
  code: string;
  dialCode: string;
  name: string;
}

export const DEFAULT_COUNTRY_CODE = "NG";
export const DEFAULT_DIAL_CODE = "+234";

/**
 * Best-effort guess at the visitor's country from their device time zone.
 * Returns null when the zone is unknown, so callers keep their default.
 */
export function detectCountryCode(): string | null {
  try {
    const { timeZone } = Intl.DateTimeFormat().resolvedOptions();
    return timeZone ? (TIMEZONE_TO_COUNTRY[timeZone] ?? null) : null;
  } catch {
    return null;
  }
}

/** flagcdn is already whitelisted in next.config.ts `images.remotePatterns`. */
export function flagUrl(code: string) {
  return `https://flagcdn.com/w40/${code.toLowerCase()}.png`;
}
