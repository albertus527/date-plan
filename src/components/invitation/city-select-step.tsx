"use client";

import { CheckIcon, HeartIcon, MapPinIcon } from "lucide-react";
import { motion } from "motion/react";

import { cn } from "@/lib/utils";
import { CityId, invitationConfig } from "./invitation-config";

type Props = {
  selected: CityId | null;
  onChange: (city: CityId) => void;
  onSubmit: () => void;
};

export function CitySelectStep({ selected, onChange, onSubmit }: Props) {
  return (
    <div className="w-full">
      <div className="mb-7 text-center">
        <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-(--romance-soft) px-3 py-1 text-xs font-semibold text-(--romance-heart)">
          <HeartIcon className="size-3 fill-current" /> Pilih satu kota
        </span>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {invitationConfig.citiesTitle}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">{invitationConfig.citiesSubtitle}</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {invitationConfig.cities.map((city) => {
          const isSelected = selected === city.id;
          return (
            <motion.button
              key={city.id}
              type="button"
              onClick={() => onChange(city.id)}
              aria-pressed={isSelected}
              whileTap={{ scale: 0.98 }}
              className={cn(
                "relative flex min-h-24 items-center gap-3 rounded-2xl border p-4 text-left transition-all",
                "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-(--romance-heart)/25",
                isSelected
                  ? "border-(--romance-heart) bg-(--romance-soft) shadow-sm"
                  : "border-border bg-card/75 hover:border-(--romance-heart)/45 hover:bg-card",
              )}
            >
              <span
                className={cn(
                  "grid size-11 shrink-0 place-items-center rounded-xl",
                  isSelected ? "bg-(--romance-heart) text-white" : "bg-muted text-muted-foreground",
                )}
              >
                <MapPinIcon className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block font-semibold">{city.label}</span>
              </span>
              {isSelected && (
                <span className="absolute right-3 top-3 grid size-5 place-items-center rounded-full bg-(--romance-heart) text-white">
                  <CheckIcon className="size-3" strokeWidth={3} />
                </span>
              )}
            </motion.button>
          );
        })}
      </div>

      <button
        type="button"
        disabled={!selected}
        onClick={onSubmit}
        className="mt-6 h-12 w-full rounded-full bg-(--romance-heart) font-semibold text-white shadow-lg transition hover:brightness-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-(--romance-heart)/30 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Lanjut pilih date
      </button>
    </div>
  );
}
