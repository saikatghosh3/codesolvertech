"use client";

import { Check, ChevronDown, Search } from "lucide-react";
import type { ChangeEvent, KeyboardEvent } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { ContactFieldKey } from "./contact-form-data";
import {
  getCountryFlag,
  getCountryNames,
  PHONE_COUNTRIES,
} from "./phone-countries";
import { INPUT_CLASS, LABEL_CLASS } from "./contact-fields";

const COUNTRY_NAMES = Object.fromEntries(
  PHONE_COUNTRIES.map(({ region }) => [region, region])
);
const DEBOUNCE_MS = 200;
const LISTBOX_ID = "phone-country-listbox";

interface PhoneNumberFieldProps {
  country: string;
  error?: string;
  maxLength: number;
  placeholder: string;
  value: string;
  onChange: (key: ContactFieldKey, value: string) => void;
  onBlur: (key: ContactFieldKey) => void;
}

function normalizeSearch(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export default function PhoneNumberField({
  country,
  error,
  maxLength,
  placeholder,
  value,
  onChange,
  onBlur,
}: PhoneNumberFieldProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [countryNames, setCountryNames] = useState<Record<string, string>>(
    COUNTRY_NAMES
  );
  const containerRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(
      () => setDebouncedSearch(search),
      DEBOUNCE_MS
    );
    return () => window.clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    if (!isOpen) return;

    const focusFrame = window.requestAnimationFrame(() => searchRef.current?.focus());
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !containerRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener("pointerdown", closeOnOutsideClick);
    };
  }, [isOpen]);

  const selectedCountry = PHONE_COUNTRIES.find(
    ({ region }) => region === country
  ) ?? PHONE_COUNTRIES[0];
  const query = normalizeSearch(debouncedSearch);
  const filteredCountries = useMemo(
    () =>
      PHONE_COUNTRIES.filter(({ region, callingCode }) => {
        const name = countryNames[region] ?? region;
        return (
          !query ||
          normalizeSearch(name).includes(query) ||
          normalizeSearch(region).includes(query) ||
          callingCode.includes(query)
        );
      }).sort((a, b) => {
        const nameA = countryNames[a.region] ?? a.region;
        const nameB = countryNames[b.region] ?? b.region;
        return nameA < nameB ? -1 : nameA > nameB ? 1 : 0;
      }),
    [countryNames, query]
  );

  const openPicker = () => {
    setCountryNames(getCountryNames());
    setSearch("");
    setDebouncedSearch("");
    setIsOpen(true);
  };

  const chooseCountry = (region: string) => {
    onChange("phoneCountry", region);
    onBlur("phone");
    setIsOpen(false);
    setSearch("");
    setDebouncedSearch("");
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  };

  const handleSearchKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      setIsOpen(false);
      triggerRef.current?.focus();
    } else if (event.key === "ArrowDown" && filteredCountries.length > 0) {
      event.preventDefault();
      containerRef.current
        ?.querySelector<HTMLButtonElement>(`#${LISTBOX_ID} [role="option"]`)
        ?.focus();
    }
  };

  const handleOptionKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (event.key === "Escape") {
      event.preventDefault();
      setIsOpen(false);
      triggerRef.current?.focus();
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const direction = event.key === "ArrowDown" ? 1 : -1;
      const nextIndex =
        (index + direction + filteredCountries.length) % filteredCountries.length;
      containerRef.current
        ?.querySelectorAll<HTMLButtonElement>(`#${LISTBOX_ID} [role="option"]`)
        .item(nextIndex)
        ?.focus();
    }
  };

  return (
    <div className="space-y-1.5">
      <label
        htmlFor="phone"
        className={`${LABEL_CLASS} flex items-center justify-between`}
      >
        <span>Phone / WhatsApp</span>
        <span className="text-[10px] text-text-muted/60 lowercase">(optional)</span>
      </label>

      <div className="flex min-w-0 gap-2">
        <div ref={containerRef} className="relative w-[44%] shrink-0 sm:w-[46%]">
          <button
            ref={triggerRef}
            type="button"
            aria-label={`Country calling code: ${countryNames[selectedCountry.region] ?? selectedCountry.name}, ${selectedCountry.callingCode}`}
            aria-haspopup="listbox"
            aria-expanded={isOpen}
            aria-controls={LISTBOX_ID}
            aria-describedby={error ? "phone-error" : undefined}
            onClick={() => (isOpen ? setIsOpen(false) : openPicker())}
            onBlur={() => onBlur("phone")}
            className={`${INPUT_CLASS} flex w-full items-center justify-between gap-2 px-3 text-left ${
              error
                ? "border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/15"
                : ""
            }`}
          >
            <span className="flex min-w-0 items-center gap-2">
              <span className="text-lg leading-none" aria-hidden="true">
                {getCountryFlag(selectedCountry.region)}
              </span>
              <span className="truncate font-semibold">
                {selectedCountry.callingCode}
              </span>
            </span>
            <ChevronDown
              size={16}
              className={`shrink-0 text-text-muted transition-transform ${
                isOpen ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>

          {isOpen ? (
            <div className="absolute left-0 top-full z-50 mt-2 w-[min(20rem,calc(100vw-3rem))] overflow-hidden rounded-2xl border border-slate-200/80 bg-white/95 p-2 shadow-[0_20px_60px_-18px_rgba(15,23,42,0.35)] backdrop-blur-xl dark:border-white/10 dark:bg-[#0b111b]/98">
              <div className="relative">
                <Search
                  size={16}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
                  aria-hidden="true"
                />
                <input
                  ref={searchRef}
                  type="search"
                  role="combobox"
                  aria-label="Search countries"
                  aria-autocomplete="list"
                  aria-expanded="true"
                  aria-controls={LISTBOX_ID}
                  placeholder="Search country or dial code"
                  value={search}
                  onChange={(event: ChangeEvent<HTMLInputElement>) =>
                    setSearch(event.target.value)
                  }
                  onKeyDown={handleSearchKeyDown}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm text-text-main outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15 dark:border-white/10 dark:bg-white/5"
                />
              </div>

              <div
                id={LISTBOX_ID}
                role="listbox"
                aria-label="Countries and calling codes"
                className="mt-2 max-h-64 overflow-y-auto overscroll-contain"
              >
                {filteredCountries.length ? (
                  filteredCountries.map((item, index) => {
                    const isSelected = item.region === country;
                    return (
                      <button
                        key={item.region}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => chooseCountry(item.region)}
                        onKeyDown={(event) => handleOptionKeyDown(event, index)}
                        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                          isSelected
                            ? "bg-primary/10 text-primary"
                            : "text-text-main hover:bg-slate-100 dark:hover:bg-white/8"
                        }`}
                      >
                        <span className="text-xl leading-none" aria-hidden="true">
                          {getCountryFlag(item.region)}
                        </span>
                        <span className="min-w-0 flex-1 truncate text-sm font-medium">
                          {countryNames[item.region] ?? item.name}
                        </span>
                        <span className="font-mono text-xs text-text-muted">
                          {item.callingCode}
                        </span>
                        {isSelected ? (
                          <Check size={15} className="text-primary" aria-hidden="true" />
                        ) : null}
                      </button>
                    );
                  })
                ) : (
                  <p className="px-3 py-8 text-center text-sm text-text-muted">
                    No countries match “{debouncedSearch}”.
                  </p>
                )}
              </div>
            </div>
          ) : null}
        </div>

        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel-national"
          inputMode="tel"
          maxLength={maxLength}
          placeholder={placeholder}
          value={value}
          onChange={(event: ChangeEvent<HTMLInputElement>) =>
            onChange("phone", event.target.value)
          }
          onBlur={() => onBlur("phone")}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "phone-error" : undefined}
          className={`${INPUT_CLASS} min-w-0 flex-1 px-3 sm:px-4 ${
            error
              ? "border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/15"
              : ""
          }`}
        />
      </div>

      {error ? (
        <p
          id="phone-error"
          className="text-xs leading-relaxed text-red-600 dark:text-red-400"
          role="alert"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}
