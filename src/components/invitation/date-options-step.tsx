"use client";

import { FormEvent, useRef, useState } from "react";
import { CheckIcon, HeartIcon, PlusIcon, SparklesIcon } from "lucide-react";
import { motion } from "motion/react";

import { cn } from "@/lib/utils";
import { CityId, DateActivity, invitationConfig } from "./invitation-config";

type Props = {
  city: CityId | null;
  selected: DateActivity[];
  onChange: (items: DateActivity[]) => void;
  onSubmit: () => void;
};

export function DateOptionsStep({ city, selected, onChange, onSubmit }: Props) {
  const [customValue, setCustomValue] = useState("");
  const [customActivities, setCustomActivities] = useState<DateActivity[]>([]);
  const customIdCounter = useRef(0);

  const lockedIds = city ? invitationConfig.cityLockedActivities[city] ?? [] : [];
  const activities: DateActivity[] = [...invitationConfig.activities, ...customActivities];

  const isLocked = (activity: DateActivity) => lockedIds.includes(activity.id);

  const toggle = (activity: DateActivity) => {
    if (isLocked(activity)) return;
    const exists = selected.some((item) => item.id === activity.id);
    if (exists) {
      onChange(selected.filter((item) => item.id !== activity.id));
    } else {
      onChange([...selected, activity]);
    }
  };

  const addCustom = (event: FormEvent) => {
    event.preventDefault();
    const label = customValue.trim();
    if (!label) return;

    customIdCounter.current += 1;
    const custom: DateActivity = {
      id: `custom-${customIdCounter.current}`,
      label,
      description: "Ide date spesial dari sayangku",
      icon: SparklesIcon,
    };
    setCustomActivities((items) => [...items, custom]);
    setCustomValue("");
    toggle(custom);
  };

  return (
    <div className="w-full">
      <div className="mb-7 text-center">
        <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-(--romance-soft) px-3 py-1 text-xs font-semibold text-(--romance-heart)">
          <HeartIcon className="size-3 fill-current" /> Pilih sebanyak yang sayangku mau
        </span>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Kita mau date ke mana?</h1>
        <p className="mt-2 text-sm text-muted-foreground">Pilih yang paling bikin sayangku excited ✨</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {activities.map((activity) => {
          const Icon = activity.icon ?? SparklesIcon;
          const locked = isLocked(activity);
          const isSelected = selected.some((item) => item.id === activity.id);
          return (
            <motion.button
              layout
              type="button"
              key={activity.id}
              onClick={() => toggle(activity)}
              disabled={locked}
              aria-pressed={isSelected}
              whileTap={locked ? undefined : { scale: 0.98 }}
              className={cn(
                "relative flex min-h-20 items-center gap-3 rounded-2xl border p-4 text-left transition-all",
                "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-(--romance-heart)/25",
                locked && "cursor-not-allowed opacity-45 grayscale",
                !locked && isSelected
                  ? "border-(--romance-heart) bg-(--romance-soft) shadow-sm"
                  : "border-border bg-card/75 hover:border-(--romance-heart)/45 hover:bg-card",
              )}
            >
              <span className={cn(
                "grid size-10 shrink-0 place-items-center rounded-xl",
                locked ? "bg-muted text-muted-foreground" : isSelected ? "bg-(--romance-heart) text-white" : "bg-muted text-muted-foreground",
              )}>
                <Icon className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block font-semibold">{activity.label}</span>
                {locked && (
                  <span className="block truncate text-xs text-muted-foreground">
                    Tidak tersedia di kota ini
                  </span>
                )}
              </span>
              {isSelected && !locked && (
                <span className="absolute right-3 top-3 grid size-5 place-items-center rounded-full bg-(--romance-heart) text-white">
                  <CheckIcon className="size-3" strokeWidth={3} />
                </span>
              )}
            </motion.button>
          );
        })}
      </div>

      <form onSubmit={addCustom} className="mt-4 flex gap-2">
        <label htmlFor="custom-date" className="sr-only">Tambahkan pilihan date sendiri</label>
        <input
          id="custom-date"
          value={customValue}
          onChange={(event) => setCustomValue(event.target.value)}
          placeholder="Atau tulis ide date sayangku..."
          className="h-11 min-w-0 flex-1 rounded-xl border bg-card/80 px-4 text-sm outline-none placeholder:text-muted-foreground focus:border-(--romance-heart) focus:ring-3 focus:ring-(--romance-heart)/15"
        />
        <button
          type="submit"
          disabled={!customValue.trim()}
          className="grid size-11 shrink-0 place-items-center rounded-xl bg-(--romance-heart) text-white disabled:opacity-40"
          aria-label="Tambah pilihan date"
        >
          <PlusIcon className="size-5" />
        </button>
      </form>

      <button
        type="button"
        disabled={selected.length === 0}
        onClick={onSubmit}
        className="mt-1 h-12 w-full rounded-full bg-(--romance-heart) font-semibold text-white shadow-lg transition hover:brightness-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-(--romance-heart)/30 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Atur tanggal date ({selected.length})
      </button>
    </div>
  );
}
