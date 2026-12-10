"use client";

import { Check, ChevronsUpDown } from "lucide-react";
import { useCallback, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

export interface Option {
  label: string;
  value: string;
}

interface MultiSelectProps {
  className?: string; // Class for the trigger button
  onChange: (value: string[]) => void;
  options: Option[];
  placeholder?: string;
  selected: string[];
}

export function MultiSelect({
  options,
  selected,
  onChange,
  placeholder = "Select options...",
  className,
}: MultiSelectProps) {
  const [open, setOpen] = useState(false);

  const handleUnselect = useCallback(
    (item: string) => {
      onChange(selected.filter((i) => i !== item));
    },
    [onChange, selected]
  );

  const handleSelect = useCallback(
    (item: string) => {
      if (selected.includes(item)) {
        handleUnselect(item);
      } else {
        onChange([...selected, item]);
      }
    },
    [handleUnselect, onChange, selected]
  );

  // derived state for label display
  const selectedLabels = selected
    .map((val) => options.find((opt) => opt.value === val)?.label)
    .filter(Boolean);

  const displayLabel =
    selectedLabels.length > 0 ? selectedLabels.join(", ") : placeholder;

  return (
    <Popover onOpenChange={setOpen} open={open}>
      <PopoverTrigger asChild>
        <Button
          aria-expanded={open}
          className={cn(
            "justify-between font-normal hover:bg-transparent",
            className,
            // Apply placeholder styling if nothing selected
            selected.length === 0 && "text-(--color-muted-foreground)"
          )}
          role="combobox"
          variant="ghost"
        >
          <span className="block w-full truncate text-left">
            {selected.length > 0 ? (
              <span className="text-(--color-foreground)">{displayLabel}</span>
            ) : (
              placeholder
            )}
          </span>
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className={cn(
          "w-[var(--radix-popover-trigger-width)] rounded-none border p-0",
          "border-(--color-input) bg-(--color-background) text-(--color-foreground)"
        )}
      >
        <div
          className="flex max-h-[300px] flex-col overflow-y-auto"
          role="listbox"
        >
          {options.map((option) => (
            <MultiSelectOption
              isSelected={selected.includes(option.value)}
              key={option.value}
              onSelect={handleSelect}
              option={option}
            />
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}

/**
 * One row of the list. Extracted so the click handler can close over its own
 * option instead of being rebuilt per row inside the parent's map.
 */
function MultiSelectOption({
  isSelected,
  onSelect,
  option,
}: {
  isSelected: boolean;
  onSelect: (value: string) => void;
  option: { label: string; value: string };
}) {
  const handleClick = useCallback(
    () => onSelect(option.value),
    [onSelect, option.value]
  );

  return (
    <button
      aria-selected={isSelected}
      className={cn(
        "relative flex w-full cursor-pointer select-none items-center py-3 pr-4 pl-4 text-left text-sm outline-none transition-colors",
        "hover:bg-(--color-surface) focus:bg-(--color-surface)",
        isSelected ? "bg-(--color-surface)" : ""
      )}
      onClick={handleClick}
      role="option"
      type="button"
    >
      <div
        className={cn(
          "mr-3 flex h-4 w-4 items-center justify-center rounded-[4px] border border-primary/50",
          isSelected
            ? "border-primary bg-primary text-primary-foreground"
            : "opacity-50 [&_svg]:invisible"
        )}
      >
        <Check className={cn("h-3 w-3")} />
      </div>
      <span className="flex-1 truncate">{option.label}</span>
    </button>
  );
}
