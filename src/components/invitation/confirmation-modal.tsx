"use client";

import { HeartIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

type Props = {
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

export function ConfirmationModal({ open, onConfirm, onCancel }: Props) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-60 grid place-items-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={onCancel}
          role="alertdialog"
          aria-modal="true"
          aria-label="Konfirmasi plan"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-sm rounded-3xl border bg-card p-7 text-center shadow-2xl"
          >
            <div className="mx-auto mb-4 grid size-14 place-items-center rounded-full bg-(--romance-soft) text-(--romance-heart)">
              <HeartIcon className="size-7 fill-current" />
            </div>
            <h2 className="text-xl font-semibold">Sayangku yakin plannya udah sesuaii?</h2>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={onCancel}
                className="h-11 flex-1 rounded-full border border-border bg-card font-medium text-muted-foreground transition hover:bg-muted focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/30"
              >
                No, cek lagi
              </button>
              <button
                type="button"
                onClick={onConfirm}
                className="h-11 flex-1 rounded-full bg-(--romance-heart) font-semibold text-white shadow transition hover:brightness-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-(--romance-heart)/30"
              >
                Yes!
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
