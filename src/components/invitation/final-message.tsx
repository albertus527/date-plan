"use client";

import { CalendarDaysIcon, HeartIcon, PartyPopperIcon } from "lucide-react";
import { motion } from "motion/react";

import { PlannedDate } from "./invitation-config";

const formatDate = (date: string) =>
  new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`));

export function FinalMessage({ items, onReset }: { items: PlannedDate[]; onReset: () => void }) {
  return (
    <div className="w-full text-center">
      <motion.div
        initial={{ scale: 0, rotate: -15 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 220, damping: 14 }}
        className="mx-auto mb-5 grid size-16 place-items-center rounded-full bg-(--romance-soft) text-(--romance-heart)"
      >
        <PartyPopperIcon className="size-8" />
      </motion.div>

      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Yayyyy! 💖</h1>

      <div className="mt-7 space-y-3 text-left">
        {items.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 + index * 0.12 }}
            className="flex items-center gap-3 rounded-2xl border border-(--romance-heart)/20 bg-(--romance-soft)/60 p-4"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-(--romance-heart) font-bold text-white">
              {index + 1}
            </span>
            <span>
              <span className="block font-semibold">{item.label}</span>
              <span className="mt-0.5 flex items-center gap-1.5 text-sm text-muted-foreground">
                <CalendarDaysIcon className="size-3.5" />
                {formatDate(item.date)}
              </span>
            </span>
          </motion.div>
        ))}
      </div>

      <p className="mt-6 text-sm font-medium text-(--romance-heart)">
        It&apos;s a date! See you, sayangku 💕
      </p>

      <button
        type="button"
        onClick={onReset}
        className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-(--romance-heart) font-semibold text-white shadow-lg transition hover:brightness-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-(--romance-heart)/30"
      >
        <HeartIcon className="size-4 fill-current" />
        OK
      </button>
    </div>
  );
}
