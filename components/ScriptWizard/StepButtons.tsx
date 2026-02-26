"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { PenLine, Check } from "lucide-react";

interface Option {
  value: string;
  label: string;
  emoji?: string;
}

interface StepButtonsProps {
  options: Option[];
  selected: string | null;
  onSelect: (value: string) => void;
  allowCustom?: boolean;
  customPlaceholder?: string;
}

function isCustomValue(value: string | null, options: Option[]): boolean {
  if (!value) return false;
  return !options.some((o) => o.value === value);
}

export function StepButtons({
  options,
  selected,
  onSelect,
  allowCustom = false,
  customPlaceholder = "Escreva o que quiser...",
}: StepButtonsProps) {
  const hasCustom = isCustomValue(selected, options);
  const [customOpen, setCustomOpen] = useState(hasCustom);
  const [customText, setCustomText] = useState(hasCustom ? (selected ?? "") : "");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (customOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [customOpen]);

  function handleOpenCustom() {
    setCustomOpen(true);
    setCustomText("");
  }

  function handleConfirmCustom() {
    const trimmed = customText.trim();
    if (!trimmed) return;
    onSelect(trimmed);
  }

  function handleCustomKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") handleConfirmCustom();
    if (e.key === "Escape") setCustomOpen(false);
  }

  const customIsActive = hasCustom || customOpen;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-3">
        {options.map((option) => (
          <Button
            key={option.value}
            variant="outline"
            size="md"
            selected={selected === option.value}
            onClick={() => {
              setCustomOpen(false);
              onSelect(option.value);
            }}
            className="flex-shrink-0"
          >
            {option.emoji && <span>{option.emoji}</span>}
            {option.label}
          </Button>
        ))}

        {allowCustom && (
          <Button
            variant="outline"
            size="md"
            selected={customIsActive}
            onClick={handleOpenCustom}
            className="flex-shrink-0 gap-1.5"
          >
            <PenLine size={13} />
            {hasCustom ? `"${selected}"` : "Outro..."}
          </Button>
        )}
      </div>

      {allowCustom && customOpen && (
        <div className="flex gap-2 items-center">
          <input
            ref={inputRef}
            type="text"
            value={customText}
            onChange={(e) => setCustomText(e.target.value)}
            onKeyDown={handleCustomKeyDown}
            placeholder={customPlaceholder}
            className="flex-1 rounded-xl bg-zinc-900 border border-violet-500/50 px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition"
          />
          <Button
            variant="primary"
            size="sm"
            disabled={!customText.trim()}
            onClick={handleConfirmCustom}
            className="flex-shrink-0"
          >
            <Check size={14} />
            OK
          </Button>
        </div>
      )}
    </div>
  );
}
