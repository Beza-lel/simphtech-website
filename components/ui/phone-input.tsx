"use client";

import { ChevronDown, Search } from "lucide-react";
import Image from "next/image";
import type * as React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import {
  type CountryData,
  DEFAULT_COUNTRY_CODE,
  detectCountryCode,
  flagUrl,
} from "@/lib/countries";
import { COUNTRIES } from "@/lib/countries-data";
import { cn } from "@/lib/utils";

interface PhoneInputProps
  extends Omit<React.ComponentProps<"input">, "type" | "onChange"> {
  countryCode?: string;
  inputClassName?: string;
  onChange: (value: string) => void;
  onCountryChange?: (countryCode: string, dialCode: string) => void;
  placeholder?: string;
  value?: string;
}

export function PhoneInput({
  value = "",
  onChange,
  countryCode,
  onCountryChange,
  placeholder = "(805) 662-5678",
  className = "",
  inputClassName = "",
  ...props
}: PhoneInputProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentCountryCode, setCurrentCountryCode] = useState(
    countryCode || DEFAULT_COUNTRY_CODE
  );
  const dropdownRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const flagButtonRef = useRef<HTMLButtonElement>(null);

  const selectedCountry =
    COUNTRIES.find((c) => c.code === currentCountryCode) ?? COUNTRIES[0];

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const { target } = event;
      if (
        // Narrowing beats asserting: `event.target` is an EventTarget, and
        // `contains` needs a Node. `instanceof` proves it instead of an `as`.
        target instanceof Node &&
        containerRef.current &&
        !containerRef.current.contains(target)
      ) {
        setIsOpen(false);
        setSearchQuery("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const lastExternalCode = useRef(countryCode);

  // Default to the visitor's own country on first paint; they can still switch.
  const didAutoDetect = useRef(false);
  useEffect(() => {
    // biome-ignore lint/suspicious/noUnnecessaryConditions: the rule reads the ref's initialiser as its only value and misses the assignment on the next line. The effect re-runs whenever currentCountryCode changes, so without this latch auto-detection would keep overriding a country the visitor picked by hand.
    if (didAutoDetect.current) {
      return;
    }
    didAutoDetect.current = true;

    const detected = detectCountryCode();
    if (!detected || detected === currentCountryCode) {
      return;
    }

    const match = COUNTRIES.find((c) => c.code === detected);
    if (!match) {
      return;
    }

    lastExternalCode.current = match.code;
    setCurrentCountryCode(match.code);
    onCountryChange?.(match.code, match.dialCode);
  }, [currentCountryCode, onCountryChange]);

  // React to genuine external changes only, so auto-detection isn't reverted.
  useEffect(() => {
    if (countryCode && countryCode !== lastExternalCode.current) {
      lastExternalCode.current = countryCode;
      setCurrentCountryCode(countryCode);
    }
  }, [countryCode]);

  const handlePhoneChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const phoneValue = e.target.value.replace(/\D/g, "");
      onChange(phoneValue);
    },
    [onChange]
  );

  const handleCountrySelect = useCallback(
    (country: CountryData) => {
      setCurrentCountryCode(country.code);
      onCountryChange?.(country.code, country.dialCode);
      setIsOpen(false);
      setSearchQuery("");
    },
    [onCountryChange]
  );

  const toggleDropdown = useCallback(() => setIsOpen((prev) => !prev), []);

  const handleSearchChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value),
    []
  );

  const filteredCountries = COUNTRIES.filter(
    (country) =>
      country.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      country.dialCode.includes(searchQuery) ||
      country.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div
      className={cn("relative flex items-center gap-2", className)}
      ref={containerRef}
    >
      {/* Country Selector */}
      <div className="relative">
        <button
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          aria-label="Select country"
          className="flex h-10 items-center gap-2 rounded-l bg-transparent px-3 transition-colors hover:bg-(--color-surface-strong)"
          onClick={toggleDropdown}
          ref={flagButtonRef}
          type="button"
        >
          <Image
            alt={`${selectedCountry.name} flag`}
            className="rounded-sm object-cover"
            height={20}
            src={flagUrl(selectedCountry.code)}
            width={28}
          />

          <span className="text-(--color-foreground) text-sm">
            {selectedCountry.dialCode}
          </span>
          <ChevronDown
            className={cn(
              "h-4 w-4 text-(--color-muted) transition-transform",
              isOpen ? "rotate-180" : ""
            )}
          />
        </button>

        {/* Dropdown */}
        {isOpen ? (
          <div
            className="absolute top-full left-0 isolate z-[100] mt-1 max-h-64 w-72 overflow-hidden rounded-none border border-(--color-input) bg-(--color-background) shadow-xl"
            ref={dropdownRef}
            role="listbox"
          >
            {/* Search Input */}
            <div className="sticky top-0 border-(--color-input) border-b bg-(--color-background) p-2">
              <div className="relative">
                <Search className="absolute top-1/2 left-2 h-4 w-4 -translate-y-1/2 text-(--color-muted-foreground)" />
                <input
                  className="w-full rounded bg-(--color-surface) py-2 pr-3 pl-8 text-(--color-foreground) text-sm placeholder:text-(--color-muted-foreground) focus:outline-none focus:ring-(--color-ring) focus:ring-1"
                  onChange={handleSearchChange}
                  placeholder="Search countries…"
                  type="text"
                  value={searchQuery}
                />
              </div>
            </div>

            {/* Countries List */}
            <div className="max-h-48 overflow-y-auto bg-(--color-background)">
              {filteredCountries.length === 0 ? (
                <div className="px-4 py-3 text-center text-(--color-muted) text-sm">
                  No countries found
                </div>
              ) : (
                filteredCountries.map((country) => (
                  <CountryRow
                    country={country}
                    isSelected={country.code === currentCountryCode}
                    key={country.code}
                    onSelect={handleCountrySelect}
                  />
                ))
              )}
            </div>
          </div>
        ) : null}
      </div>

      {/* Phone Number Input */}
      <Input
        className={cn(
          "flex-1 rounded-none rounded-r border-none bg-transparent text-(--color-foreground) placeholder:text-(--color-muted-foreground) focus:ring-0 focus:ring-offset-0",
          inputClassName
        )}
        onChange={handlePhoneChange}
        placeholder={placeholder}
        type="tel"
        value={value}
        {...props}
      />
    </div>
  );
}

/**
 * One row of the country list. Extracted so its click handler can close over
 * its own country rather than being rebuilt per row inside the parent's map.
 */
function CountryRow({
  country,
  isSelected,
  onSelect,
}: {
  country: CountryData;
  isSelected: boolean;
  onSelect: (country: CountryData) => void;
}) {
  const handleClick = useCallback(() => onSelect(country), [country, onSelect]);

  return (
    <button
      aria-selected={isSelected}
      className={cn(
        "flex w-full items-center gap-3 px-3 py-2 text-left transition-colors hover:bg-(--color-surface-strong)",
        isSelected && "bg-(--color-surface-strong)"
      )}
      onClick={handleClick}
      role="option"
      type="button"
    >
      <Image
        alt={`${country.name} flag`}
        className="rounded-sm object-cover"
        height={16}
        src={flagUrl(country.code)}
        width={24}
      />
      <span className="flex-1 truncate text-(--color-foreground) text-sm">
        {country.name}
      </span>
      <span className="text-(--color-muted) text-sm">{country.dialCode}</span>
    </button>
  );
}
