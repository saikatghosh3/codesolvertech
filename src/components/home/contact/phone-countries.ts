import {
  getCountries,
  getCountryCallingCode,
  type CountryCode,
} from "libphonenumber-js";

export const PHONE_COUNTRIES = getCountries()
  .map((region) => ({
    region,
    name: region,
    callingCode: `+${getCountryCallingCode(region)}`,
  }))
  .sort((a, b) => (a.region < b.region ? -1 : a.region > b.region ? 1 : 0));

export function getCountryFlag(region: CountryCode): string {
  return String.fromCodePoint(
    ...region
      .toUpperCase()
      .split("")
      .map((character) => 127397 + character.charCodeAt(0))
  );
}

export function getCountryNames(): Record<CountryCode, string> {
  const displayNames = new Intl.DisplayNames(["en"], { type: "region" });
  return Object.fromEntries(
    PHONE_COUNTRIES.map(({ region }) => [
      region,
      displayNames.of(region) ?? region,
    ])
  ) as Record<CountryCode, string>;
}

const PHONE_COUNTRY_CODES = new Set<string>(
  PHONE_COUNTRIES.map(({ region }) => region)
);

export const DEFAULT_PHONE_COUNTRY: CountryCode = "BD";

export function isPhoneCountryCode(value: string): value is CountryCode {
  return PHONE_COUNTRY_CODES.has(value);
}
