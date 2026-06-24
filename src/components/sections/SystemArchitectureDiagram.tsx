"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

type Branch = { label: string; items: string[] };

type ArchStep = {
  id: string;
  title: string;
  subtitle: string;
  body?: string;
  branches?: Branch[];
  highlight?: boolean;
};

const STEPS: ArchStep[] = [
  {
    id: "danisan",
    title: "Danışan",
    subtitle: "Sürecin merkezi",
    body: "Tüm veri akışı danışan odaklı klinik süreçten beslenir.",
  },
  {
    id: "giris",
    title: "Veri girişi",
    subtitle: "3 paralel kanal",
    branches: [
      { label: "Taramalar", items: ["Anketler", "Sonuçlar kaydedilir"] },
      { label: "Testler", items: ["Ölçekler", "Sonuçlar kaydedilir"] },
      {
        label: "Görüntülü görüşme",
        items: [
          "Seans",
          "Otomatik transkript",
          "Yazılı transkript",
          "Her seans ayrı kaydedilir",
        ],
      },
    ],
  },
  {
    id: "havuz",
    title: "Veri havuzu",
    subtitle: "Bütünleşik depolama",
    body: "Tarama, test ve seans verileri tek danışan veri havuzunda birleşir.",
  },
  {
    id: "llm",
    title: "Şema LLM",
    subtitle: "Ekol bazlı motor",
    body: "Şema tabanlı özel LLM; bütünleşik havuz üzerinde yapılandırılmış analiz üretir.",
  },
  {
    id: "cikti",
    title: "Klinik çıktı",
    subtitle: "Formülasyon & görsel",
    body: "Vaka kavramsallaştırma ve görselleştirme; terapist onayına sunulur.",
  },
  {
    id: "panel",
    title: "Terapist paneli",
    subtitle: "Tek ekran",
    body: "Özetler, formülasyon ve takip tek panelde; klinik karar desteklenir.",
    highlight: true,
  },
];

function RightArrow() {
  return (
    <div
      className="flex shrink-0 items-center justify-center px-0.5 text-[color:var(--mint)]/70 md:px-1"
      aria-hidden
    >
      <ChevronRight size={18} strokeWidth={2} />
    </div>
  );
}

function StepNode({
  step,
  index,
  isRevealed,
  isActive,
  isNext,
  onSelect,
}: {
  step: ArchStep;
  index: number;
  isRevealed: boolean;
  isActive: boolean;
  isNext: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      disabled={!isRevealed && !isNext}
      aria-expanded={isActive}
      aria-current={isActive ? "step" : undefined}
      className={cn(
        "group relative flex min-w-[5.5rem] max-w-[7.5rem] flex-col items-center gap-1.5 rounded-xl border px-2 py-3 text-center transition-all duration-200 sm:min-w-[6.5rem] sm:px-3",
        isActive &&
          "border-[color:var(--mint)]/50 bg-[color:var(--mint)]/10 shadow-[0_0_24px_-6px_rgba(124,58,237,0.35)]",
        isRevealed &&
          !isActive &&
          "border-[color:var(--border-hover)] bg-[color:var(--bg-elevated)]/80 hover:border-[color:var(--mint)]/35",
        isNext &&
          "cursor-pointer border-dashed border-[color:var(--teal-light)]/40 bg-[color:var(--bg-elevated)]/40 hover:bg-[color:var(--bg-elevated)]/60",
        !isRevealed &&
          !isNext &&
          "cursor-not-allowed border-[color:var(--border)]/40 bg-[color:var(--bg-primary)]/50 opacity-40",
      )}
    >
      <span
        className={cn(
          "flex h-7 w-7 items-center justify-center rounded-full text-xs font-display font-bold",
          isActive
            ? "bg-[color:var(--mint)] text-black"
            : isRevealed
              ? "border border-[color:var(--teal-light)]/50 text-[color:var(--teal-light)]"
              : isNext
                ? "border border-dashed border-[color:var(--teal-light)]/60 text-[color:var(--teal-light)]"
                : "bg-black/20 text-[color:var(--text-dim)]",
        )}
      >
        {!isRevealed && !isNext ? (
          <Lock size={12} aria-hidden />
        ) : (
          index + 1
        )}
      </span>
      <span className="font-display text-[11px] font-semibold leading-tight text-[color:var(--text-primary)] sm:text-xs">
        {step.title}
      </span>
      <span className="text-[9px] leading-tight text-[color:var(--text-dim)] sm:text-[10px]">
        {step.subtitle}
      </span>
    </button>
  );
}

function ExpandedPanel({ step }: { step: ArchStep }) {
  return (
    <motion.div
      key={step.id}
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="overflow-hidden"
    >
      <div
        className={cn(
          "rounded-xl border border-[color:var(--border)] bg-[color:var(--bg-elevated)]/90 p-4 md:p-5",
          step.highlight && "border-[color:var(--mint)]/35 bg-[color:var(--mint)]/8",
        )}
      >
        {step.body ? (
          <p className="text-sm leading-relaxed text-[color:var(--text-muted)]">{step.body}</p>
        ) : null}

        {step.branches ? (
          <div className="grid gap-3 sm:grid-cols-3">
            {step.branches.map((branch) => (
              <div
                key={branch.label}
                className="rounded-lg border border-[color:var(--border)]/80 bg-[color:var(--bg-primary)]/50 p-3"
              >
                <p className="text-xs font-display font-semibold uppercase tracking-wide text-[color:var(--teal-light)]">
                  {branch.label}
                </p>
                <ul className="mt-2 space-y-1.5">
                  {branch.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs text-[color:var(--text-primary)]"
                    >
                      <span className="mt-0.5 text-[color:var(--mint)]" aria-hidden>
                        •
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </motion.div>
  );
}

export function SystemArchitectureDiagram() {
  const [revealedMax, setRevealedMax] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleSelect = (index: number) => {
    if (index <= revealedMax) {
      setActiveIndex(index);
      return;
    }
    if (index === revealedMax + 1) {
      setRevealedMax(index);
      setActiveIndex(index);
    }
  };

  const activeStep = STEPS[activeIndex];

  return (
    <div className="relative w-full rounded-b-2xl bg-[color:var(--bg-surface)] px-3 py-6 md:px-6 md:py-8">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(59,130,246,0.2) 0%, transparent 40%, transparent 60%, rgba(124,58,237,0.15) 100%)`,
        }}
      />

      <div className="relative mx-auto max-w-5xl">
        <div className="overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex min-w-max items-center justify-center gap-0 px-1 md:px-4">
            {STEPS.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <StepNode
                  step={step}
                  index={index}
                  isRevealed={index <= revealedMax}
                  isActive={index === activeIndex}
                  isNext={index === revealedMax + 1}
                  onSelect={() => handleSelect(index)}
                />
                {index < STEPS.length - 1 ? <RightArrow /> : null}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5">
          <AnimatePresence mode="wait">
            <ExpandedPanel key={activeStep.id} step={activeStep} />
          </AnimatePresence>
        </div>

        {revealedMax < STEPS.length - 1 ? (
          <p className="mt-3 text-center text-[10px] text-[color:var(--text-dim)]">
            Sonraki adım:{" "}
            <button
              type="button"
              onClick={() => handleSelect(revealedMax + 1)}
              className="font-medium text-[color:var(--teal-light)] underline-offset-2 hover:underline"
            >
              {STEPS[revealedMax + 1].title}
            </button>
          </p>
        ) : (
          <p className="mt-3 text-center text-[10px] text-[color:var(--text-dim)]">
            Tüm akış açıldı — adımlar arasında geçiş yapabilirsiniz.
          </p>
        )}
      </div>
    </div>
  );
}
