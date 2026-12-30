"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import AnnouncementDialog, { ContinueButton, fraunces } from "./AnnouncementDialog";

const ACCEPTANCES: { title: string; subtitle: string; tag?: string }[] = [
  { title: "Why Do Language Models Miss Hindi and Urdu Facts", subtitle: "When the Script Changes?" },
  { title: "The Script Moves the Score", subtitle: "An Audit of LLM-as-Judge Invariance to Romanized Hindi" },
  { title: "Cheap but Confused?", subtitle: "The Accuracy Cost of Cache-Optimized Context Layouts in LLM Agents" },
  { title: "Before Deploying a Steering Vector", subtitle: "Pipeline Artifacts in Activation Steering for Privacy" },
  {
    title: "Where Does the Security Come From?",
    subtitle: "A Controlled Evaluation of Context-Aware Input Sanitization Against Direct Prompt Injection",
  },
  {
    title: "The Clone Is Invisible, the Codec Is Not",
    subtitle: "A Matched Audit of Synthetic-Voice Provenance in Audio Language Models",
  },
  { title: "Is Adaptive Feedback Worth It?", subtitle: "A Controlled Ablation of Query Policies for Financial RAG" },
  { title: "Can a Cheap Probe Tell Which Layer to Train?", subtitle: "Limits of Layer Selection for Single-Layer GRPO" },
  {
    title: "Dense Reward Shaping for Credit Assignment",
    subtitle: "in Small Language Models: A Rigorous Negative Result",
  },
  {
    title: "When to Hand Off",
    subtitle: "An Empirical Study of Solver Switching in Hybrid Neural–Physics Cloth Simulation",
  },
  {
    title: "When Lab Benchmarks Mislead",
    subtitle: "Zero-Shot Foundation Models and Cheap Field Knowledge for Plant-Disease Diagnosis",
    tag: "Oral Presentation",
  },
];

function AAAILogo({ height }: { height: number }) {
  return (
    <span className="inline-flex rounded-md bg-white px-3 py-2 shadow-sm">
      <img
        src="/venues/aaai.png"
        alt="Association for the Advancement of Artificial Intelligence"
        style={{ height, width: "auto" }}
      />
    </span>
  );
}

// Faint Montréal silhouette: Mount Royal and its cross behind the Biosphère,
// Notre-Dame, the downtown towers and the Olympic Stadium's leaning tower.
function VenueSkyline() {
  return (
    <div className="relative">
      <div className="mb-1 text-center text-[10px] font-semibold uppercase tracking-[0.28em] text-white/50">
        AAAI-27 · Venue
      </div>
      <svg viewBox="0 0 300 92" className="block h-auto w-full" aria-hidden>
        <defs>
          <linearGradient id="montreal-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.05" />
            <stop offset="0.75" stopColor="#FFFFFF" stopOpacity="0.2" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.26" />
          </linearGradient>
          <linearGradient id="montreal-haze" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.03" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* Mount Royal + cross */}
        <g fill="url(#montreal-haze)">
          <path d="M0 84 V74 Q40 66 78 48 Q104 34 132 37 Q168 40 196 56 Q236 72 300 75 V84 Z" />
        </g>
        <path d="M112 37 V25 M108.5 29 H115.5" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.2" fill="none" />

        <g fill="url(#montreal-fill)">
          {/* Biosphère */}
          <path d="M14 84 A24 24 0 1 1 50 84 Z" />

          {/* Notre-Dame Basilica */}
          <path d="M72 84 V48 H73.5 V45 H75 V48 H79 V45 H80.5 V48 H82 V84 Z" />
          <path d="M98 84 V48 H99.5 V45 H101 V48 H105 V45 H106.5 V48 H108 V84 Z" />
          <path d="M82 84 V62 L90 54 L98 62 V84 Z" />

          {/* Downtown towers */}
          <rect x="116" y="60" width="9" height="24" />
          <rect x="127" y="42" width="13" height="42" />
          <path d="M143 84 V34 L151 24 L159 34 V84 Z" />
          <rect x="162" y="50" width="10" height="34" />
          <path d="M174 84 V40 H178 V36 H184 V40 H188 V84 Z" />
          <rect x="191" y="62" width="9" height="22" />

          {/* Olympic Stadium bowl + inclined tower */}
          <path d="M206 84 Q208 70 236 67 Q264 68 272 84 Z" />
          <path d="M262 84 Q262 48 236 25 L243 23 Q276 44 284 84 Z" />

          <rect x="0" y="84" width="300" height="8" />
        </g>

        {/* geodesic lattice on the Biosphère */}
        <g stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="0.6" fill="none">
          <path d="M8.6 64 H55.4 M10.5 76 H53.5 M14 53 H50" />
          <path d="M32 44 Q14 62 20 84 M32 44 Q50 62 44 84 M32 44 V84" />
        </g>
      </svg>
      <div className="-mt-4 pb-4 text-center">
        <div className="flex items-center justify-center gap-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/85">
          <MapPin className="h-3 w-3 text-[#9DB8FF]" />
          Montréal, Canada
        </div>
        <div className="mt-1 text-[11px] text-white/60">Palais des congrès · Feb 22–23, 2027</div>
      </div>
    </div>
  );
}

function CoverCard({ onClose }: { onClose: () => void }) {
  return (
    <div className="grid h-full md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
      <div className="announcement-cover relative flex flex-col justify-between overflow-hidden px-7 py-8 sm:px-8 sm:py-10 text-white">
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -bottom-12 -right-12 h-48 w-48 rounded-full border border-white/10" />
        <div className="relative">
          <AAAILogo height={32} />
          <div className="mt-8 text-[10px] font-semibold uppercase tracking-[0.28em] text-white/60">Announcement</div>
        </div>
        <div className="relative my-8 md:my-0">
          <div className={`${fraunces.className} text-[120px] sm:text-[160px] leading-[0.75] font-medium italic`}>11</div>
          <h2 id="aaai-title" className={`${fraunces.className} mt-4 text-[26px] sm:text-[30px] leading-[1.1] font-medium`}>
            Papers accepted at <span className="inline-block italic">AAAI 2027 Workshops</span>
          </h2>
        </div>
        <div className="relative -mx-7 -mb-8 sm:-mx-8 sm:-mb-10">
          <VenueSkyline />
        </div>
      </div>

      <div className="announcement-paper flex flex-col px-6 py-8 sm:px-9 sm:py-6">
        <div className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.28em] text-[color:var(--paper-muted)]">
          Vizuara Research
        </div>

        <ol className="mt-3 flex-1 sm:mt-2">
          {ACCEPTANCES.map((a, i) => (
            <motion.li
              key={a.title}
              className="announcement-row flex items-baseline gap-3 py-2.5 sm:py-1.5"
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.05, duration: 0.4 }}
            >
              <span className={`${fraunces.className} w-5 shrink-0 text-sm italic text-accent`}>{i + 1}</span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <span className={`${fraunces.className} text-[15px] leading-snug`}>{a.title}</span>
                  {a.tag && (
                    <span className="shrink-0 rounded-sm bg-[#F5C767] px-1.5 py-0.5 text-[9.5px] font-bold uppercase leading-none tracking-[0.08em] text-[#0A0E2A]">
                      {a.tag}
                    </span>
                  )}
                </div>
                <div className="text-[11.5px] leading-snug text-[color:var(--paper-muted)]">{a.subtitle}</div>
              </div>
            </motion.li>
          ))}
        </ol>

        <p className={`${fraunces.className} mt-5 text-[15px] italic text-[color:var(--paper-muted)] sm:mt-3`}>
          Congratulations to all our authors.
        </p>
        <div className="mt-5 flex flex-col sm:mt-3 sm:flex-row">
          <ContinueButton onClose={onClose} />
        </div>
      </div>
    </div>
  );
}

// Controlled by the parent (auto-opens on the landing page, reopened from the banner).
export default function AAAIAnnouncement({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnnouncementDialog open={open} onClose={onClose} titleId="aaai-title" widthClass="max-w-5xl">
      <CoverCard onClose={onClose} />
    </AnnouncementDialog>
  );
}
