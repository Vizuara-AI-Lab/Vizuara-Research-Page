"use client";

import { useEffect, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Fraunces } from "next/font/google";
import { X, ArrowRight } from "lucide-react";

// Shared shell for the conference acceptance pop-ups (NeurIPS, AAAI):
// overlay, card chrome, colours, confetti and action buttons.

export const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const CONFETTI_COLORS = ["#1B56FD", "#5B8AFF", "#D9B866", "#FF6B6B", "#3DDC97", "#FFFFFF"];

// Deterministic pseudo-random so server/client renders agree.
const CONFETTI = Array.from({ length: 48 }, (_, i) => {
  const r = (n: number) => ((Math.sin(i * 97.13 + n * 13.7) + 1) / 2);
  return {
    left: r(1) * 100,
    drift: (r(2) - 0.5) * 160,
    rotate: (r(3) - 0.5) * 720,
    delay: r(4) * 0.6,
    duration: 2.2 + r(5) * 1.6,
    w: 5 + r(6) * 6,
    h: r(7) > 0.5 ? 10 + r(8) * 6 : 5 + r(8) * 4,
    round: r(9) > 0.7,
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
  };
});

// One-shot confetti fall over the card to mark the double-digit milestone.
function Confetti() {
  return (
    <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden" aria-hidden>
      {CONFETTI.map((c, i) => (
        <motion.span
          key={i}
          className="absolute top-0 block"
          style={{
            left: `${c.left}%`,
            width: c.w,
            height: c.h,
            background: c.color,
            borderRadius: c.round ? "9999px" : "1px",
          }}
          initial={{ y: -30, x: 0, rotate: 0, opacity: 1 }}
          animate={{ y: 720, x: c.drift, rotate: c.rotate, opacity: [1, 1, 0] }}
          transition={{ delay: 0.5 + c.delay, duration: c.duration, ease: "easeIn" }}
        />
      ))}
    </div>
  );
}

const PRIMARY_BUTTON =
  "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition-all cursor-pointer bg-accent text-white hover:bg-accent-hover";

function ButtonArrow() {
  return <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />;
}

// Single primary action: just closes the pop-up.
export function ContinueButton({ onClose }: { onClose: () => void }) {
  return (
    <button onClick={onClose} className={PRIMARY_BUTTON}>
      Continue to site
      <ButtonArrow />
    </button>
  );
}

// Close + link through to the publications page.
export function Actions({ onClose }: { onClose: () => void }) {
  return (
    <div className="flex flex-col-reverse gap-3 sm:flex-row">
      <button
        onClick={onClose}
        className={`inline-flex items-center justify-center rounded-full border px-6 py-2.5 text-sm font-semibold transition-colors cursor-pointer border-[color:var(--paper-rule)] text-[color:var(--paper-ink)] hover:bg-black/[0.03]`}
      >
        Continue to site
      </button>
      <a href="/publications" onClick={onClose} className={PRIMARY_BUTTON}>
        Explore our research
        <ButtonArrow />
      </a>
    </div>
  );
}

// Controlled by the parent.
export default function AnnouncementDialog({
  open,
  onClose: close,
  titleId,
  widthClass = "max-w-3xl",
  children,
}: {
  open: boolean;
  onClose: () => void;
  titleId: string;
  widthClass?: string;
  children: ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="announcement-overlay fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={close}
        >
          <style>{`
            .announcement-overlay {
              background: rgba(10, 14, 42, 0.42);
              backdrop-filter: blur(10px) saturate(120%);
              -webkit-backdrop-filter: blur(10px) saturate(120%);
            }
            .announcement-paper {
              --paper: #FFFCF5;
              --paper-ink: #0A0E2A;
              --paper-muted: #5C5F73;
              --paper-rule: #E4DCC6;
              --paper-gold: #A8862F;
              background:
                radial-gradient(120% 60% at 50% 0%, rgba(1,24,216,0.06), transparent 60%),
                radial-gradient(80% 50% at 100% 100%, rgba(233,223,195,0.55), transparent 70%),
                var(--paper);
              color: var(--paper-ink);
            }
            .dark .announcement-paper {
              --paper: #0D1025;
              --paper-ink: #EDEAE0;
              --paper-muted: #9AA2B5;
              --paper-rule: #262A4D;
              --paper-gold: #D9B866;
              background:
                radial-gradient(120% 60% at 50% 0%, rgba(27,86,253,0.14), transparent 60%),
                var(--paper);
            }
            .announcement-cover {
              background:
                radial-gradient(100% 70% at 0% 0%, rgba(91,138,255,0.45), transparent 60%),
                linear-gradient(165deg, #1B56FD 0%, #0118D8 45%, #0A0E2A 100%);
            }
            .announcement-scroll { scrollbar-width: none; }
            .announcement-scroll::-webkit-scrollbar { display: none; }
            .announcement-row { border-bottom: 1px dashed var(--paper-rule); }
          `}</style>

          <motion.div
            className={`relative w-full ${widthClass}`}
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              className="announcement-scroll relative w-full max-h-[92vh] overflow-y-auto overflow-x-hidden rounded-md shadow-[0_30px_80px_-20px_rgba(10,14,42,0.55)]"
            >
              <button
                onClick={close}
                aria-label="Close announcement"
                className="absolute top-3 right-3 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-[#0A0E2A] shadow-sm backdrop-blur transition-colors hover:bg-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              {children}
              <Confetti />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
