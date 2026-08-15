"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { confettiBurst } from "@/components/velora/confetti";
import { CityId, DateActivity, invitationConfig, PlannedDate } from "./invitation-config";
import { FloatingHearts } from "./floating-hearts";
import { IntroStep } from "./intro-step";
import { CitySelectStep } from "./city-select-step";
import { DateOptionsStep } from "./date-options-step";
import { SelectionPopup } from "./selection-popup";
import { ConfirmationModal } from "./confirmation-modal";
import { FinalMessage } from "./final-message";

type Step = "intro" | "city" | "options" | "final";

const romanceColors = ["#f472b6", "#fb7185", "#f9a8d4", "#c084fc", "#fda4af"];

export function InvitationShell() {
  const reducedMotion = useReducedMotion();
  const [step, setStep] = useState<Step>("intro");
  const [city, setCity] = useState<CityId | null>(null);
  const [selected, setSelected] = useState<DateActivity[]>([]);
  const [planned, setPlanned] = useState<PlannedDate[]>([]);
  const [popupOpen, setPopupOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const celebrate = () => {
    confettiBurst({ colors: romanceColors, count: 110 });
  };

  const handleAccept = () => {
    celebrate();
    setStep("city");
  };

  const openSelectionPopup = () => {
    setPlanned(
      selected.map((activity) => {
        const existing = planned.find((item) => item.id === activity.id);
        return { ...activity, date: existing?.date ?? "" };
      }),
    );
    setPopupOpen(true);
  };

  const handleConfirmYes = () => {
    setConfirmOpen(false);
    setPopupOpen(false);
    celebrate();
    setStep("final");
  };

  const handleCityChange = (nextCity: CityId) => {
    setCity(nextCity);
    // Drop any selected activity that is locked for the newly chosen city.
    const locked = invitationConfig.cityLockedActivities[nextCity] ?? [];
    setSelected((items) => items.filter((item) => !locked.includes(item.id)));
  };

  const handleReset = () => {
    setCity(null);
    setSelected([]);
    setPlanned([]);
    setStep("intro");
  };

  const transition = reducedMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 240, damping: 24 };

  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-(--romance-bg) px-4 py-12">
      <FloatingHearts />

      <div className="relative z-10 w-full max-w-lg rounded-[2rem] border border-(--romance-heart)/15 bg-card/80 p-6 shadow-xl backdrop-blur-md sm:p-9">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={transition}
          >
            {step === "intro" && <IntroStep onAccept={handleAccept} />}
            {step === "city" && (
              <CitySelectStep
                selected={city}
                onChange={handleCityChange}
                onSubmit={() => setStep("options")}
              />
            )}
            {step === "options" && (
              <DateOptionsStep
                city={city}
                selected={selected}
                onChange={setSelected}
                onSubmit={openSelectionPopup}
              />
            )}
            {step === "final" && <FinalMessage items={planned} onReset={handleReset} />}
          </motion.div>
        </AnimatePresence>
      </div>

      <SelectionPopup
        open={popupOpen}
        items={planned}
        onChange={setPlanned}
        onClose={() => setPopupOpen(false)}
        onSubmit={() => setConfirmOpen(true)}
      />

      <ConfirmationModal
        open={confirmOpen}
        onConfirm={handleConfirmYes}
        onCancel={() => setConfirmOpen(false)}
      />
    </main>
  );
}
