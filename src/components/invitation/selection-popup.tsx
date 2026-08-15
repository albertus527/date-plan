"use client";

import { useState } from "react";
import { CalendarHeartIcon, GripVerticalIcon, HeartIcon, XIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import { cn } from "@/lib/utils";
import { invitationConfig, PlannedDate } from "./invitation-config";

type Props = {
  open: boolean;
  items: PlannedDate[];
  onChange: (items: PlannedDate[]) => void;
  onClose: () => void;
  onSubmit: () => void;
};

export function SelectionPopup({ open, items, onChange, onClose, onSubmit }: Props) {
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  const move = (from: number, to: number) => {
    if (to < 0 || to >= items.length || from === to) return;
    const next = [...items];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    onChange(next);
  };

  const setDate = (id: string, date: string) => {
    onChange(items.map((item) => (item.id === id ? { ...item, date } : item)));
  };

  const allDatesSet = items.every((item) => item.date);
  const today = new Date().toISOString().split("T")[0];

  const dateCounts = items.reduce<Record<string, number>>((counts, item) => {
    if (item.date) counts[item.date] = (counts[item.date] ?? 0) + 1;
    return counts;
  }, {});
  const hasTooManyOnSameDate = Object.values(dateCounts).some((count) => count > 2);
  const canSubmit = allDatesSet && !hasTooManyOnSameDate;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Atur urutan dan tanggal date"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ type: "spring", stiffness: 240, damping: 22 }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-md rounded-3xl border bg-card p-6 shadow-2xl"
          >
            <div className="mb-1 flex items-start justify-between gap-4">
              <div>
                <h2 className="flex items-center gap-2 text-xl font-semibold">
                  <CalendarHeartIcon className="size-5 text-(--romance-heart)" />
                  Atur plan kita
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Geser buat ubah urutan, lalu pilih tanggalnya 💗
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup"
                className="grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-muted"
              >
                <XIcon className="size-4" />
              </button>
            </div>

            <ul className="mt-4 space-y-3">
              {items.map((item, index) => (
                <li
                  key={item.id}
                  draggable
                  onDragStart={() => setDragIndex(index)}
                  onDragOver={(event) => event.preventDefault()}
                  onDrop={() => {
                    if (dragIndex !== null) move(dragIndex, index);
                    setDragIndex(null);
                  }}
                  onDragEnd={() => setDragIndex(null)}
                  className={cn(
                    "rounded-2xl border bg-(--romance-soft)/60 p-3 transition-all",
                    dragIndex === index && "opacity-50 ring-2 ring-(--romance-heart)/40",
                  )}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="cursor-grab touch-none text-muted-foreground active:cursor-grabbing"
                      aria-hidden
                    >
                      <GripVerticalIcon className="size-4" />
                    </span>
                    <span className="grid size-6 place-items-center rounded-full bg-(--romance-heart) text-xs font-bold text-white">
                      {index + 1}
                    </span>
                    <span className="flex-1 truncate font-semibold">{item.label}</span>
                    {/* Keyboard-accessible reorder controls */}
                    <span className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => move(index, index - 1)}
                        disabled={index === 0}
                        aria-label={`Pindahkan ${item.label} ke atas`}
                        className="grid size-6 place-items-center rounded-md text-muted-foreground hover:bg-muted disabled:opacity-30"
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        onClick={() => move(index, index + 1)}
                        disabled={index === items.length - 1}
                        aria-label={`Pindahkan ${item.label} ke bawah`}
                        className="grid size-6 place-items-center rounded-md text-muted-foreground hover:bg-muted disabled:opacity-30"
                      >
                        ↓
                      </button>
                    </span>
                  </div>
                  <label className="mt-2 block">
                    <span className="sr-only">Tanggal untuk {item.label}</span>
                    <input
                      type="date"
                      min={today}
                      value={item.date}
                      onChange={(event) => setDate(item.id, event.target.value)}
                      className="h-10 w-full rounded-xl border bg-card px-3 text-sm outline-none focus:border-(--romance-heart) focus:ring-3 focus:ring-(--romance-heart)/15"
                    />
                  </label>
                </li>
              ))}
            </ul>

            {hasTooManyOnSameDate && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 text-center text-sm font-medium text-(--romance-heart)"
                role="alert"
              >
                {invitationConfig.sameDateMessage}
              </motion.p>
            )}

            <button
              type="button"
              disabled={!canSubmit}
              onClick={onSubmit}
              className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-(--romance-heart) font-semibold text-white shadow-lg transition hover:brightness-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-(--romance-heart)/30 disabled:opacity-40"
            >
              <HeartIcon className="size-4 fill-current" />
              {canSubmit ? "Submit plan" : hasTooManyOnSameDate ? "Maksimal 2 date per tanggal" : "Pilih semua tanggal dulu"}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
