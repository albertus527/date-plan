"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { HeartIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { invitationConfig } from "./invitation-config";

const noTaunts = [
  "Yakin? coba pikir lagi deh 🥺",
  "Masaa engga sihh :(",
  "Tombol Ya-nya makin gede loh 👀",
  "Ayolah sayangku, satu date aja 🥹",
  "Kaka tunggu sayangku klik Ya 💗",
];

export function IntroStep({ onAccept }: { onAccept: () => void }) {
  const [noCount, setNoCount] = useState(0);

  // YES grows with each NO, capped so it stays usable.
  const yesScale = Math.min(1 + noCount * 0.28, 3.2);
  const taunt = noCount > 0 ? noTaunts[Math.min(noCount - 1, noTaunts.length - 1)] : null;

  return (
    <div className="flex flex-col items-center gap-8 text-center">
      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 12 }}
        className="grid size-16 place-items-center rounded-full bg-(--romance-soft) text-(--romance-heart) shadow-sm"
      >
        <HeartIcon className="size-8 fill-current" />
      </motion.div>

      <div className="space-y-3">
        <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          {invitationConfig.question}
        </h1>
        <p className="text-pretty text-base text-muted-foreground sm:text-lg">
          {invitationConfig.subtitle}
        </p>
      </div>

      {taunt && (
        <motion.p
          key={noCount}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm font-medium text-(--romance-heart)"
        >
          {taunt}
        </motion.p>
      )}

      <div className="flex flex-wrap items-center justify-center gap-4">
        <motion.button
          type="button"
          onClick={onAccept}
          animate={{ scale: yesScale }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
          style={{ transformOrigin: "center" }}
          className={cn(
            "inline-flex h-12 items-center justify-center gap-2 rounded-full px-8",
            "bg-(--romance-heart) text-white font-semibold shadow-lg",
            "transition-colors hover:brightness-105 focus-visible:outline-none",
            "focus-visible:ring-4 focus-visible:ring-(--romance-heart)/40",
          )}
        >
          <HeartIcon className="size-4 fill-current" />
          Ya, mau!
        </motion.button>

        <button
          type="button"
          onClick={() => setNoCount((n) => n + 1)}
          className={cn(
            "inline-flex h-11 items-center justify-center rounded-full border border-border px-6",
            "bg-card text-sm text-muted-foreground transition-colors hover:bg-muted",
            "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/30",
          )}
        >
          Engga
        </button>
      </div>
    </div>
  );
}
