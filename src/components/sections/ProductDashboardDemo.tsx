"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FileText, Video, Wand2 } from "lucide-react";
import { DEMO_PATIENT, DEMO_SESSION_SUMMARY } from "@/lib/data";
import { cn } from "@/lib/utils";

const TAB_LABELS = [
  "Seans Özeti & Beck Grafiği",
  "ABC Formu & Bilişsel Çarpıtmalar",
  "Ödevler & Maruz Bırakma",
] as const;

const ARCHIVE_ITEMS = [
  { n: "13", badge: "Onaylandı" },
  { n: "12", badge: "Onaylandı" },
  { n: "11", badge: "Onaylandı" },
] as const;

function ChartLines() {
  const reduce = useReducedMotion();
  const depression = "M 8 72 L 32 58 L 56 52 L 80 38 L 104 28 L 128 22 L 152 18 L 176 14";
  const anxiety = "M 8 68 L 32 62 L 56 48 L 80 42 L 104 32 L 128 26 L 152 20 L 176 16";

  return (
    <svg viewBox="0 0 184 80" className="h-full w-full" preserveAspectRatio="none" aria-hidden>
      {[20, 40, 60].map((y) => (
        <line key={y} x1="8" y1={y} x2="176" y2={y} stroke="rgba(96,165,250,0.12)" strokeWidth="1" />
      ))}
      <motion.path
        d={anxiety}
        fill="none"
        stroke="rgba(239,68,68,0.55)"
        strokeWidth="2"
        strokeDasharray="4 3"
        initial={reduce ? undefined : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.4, ease: "easeOut", delay: 0.4 }}
      />
      <motion.path
        d={depression}
        fill="none"
        stroke="rgba(96,165,250,0.85)"
        strokeWidth="2.5"
        initial={reduce ? undefined : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.6, ease: "easeOut", delay: 0.2 }}
      />
    </svg>
  );
}

function TypewriterSummary({ playing }: { playing: boolean }) {
  const reduce = useReducedMotion();
  const blocks = useMemo(
    () =>
      DEMO_SESSION_SUMMARY.map(
        (s, i) => `${i + 1}. ${s.title}: ${s.body}`,
      ).join("\n\n"),
    [],
  );
  const [length, setLength] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!playing) {
      setLength(0);
      setDone(false);
      return;
    }
    if (reduce) {
      setLength(blocks.length);
      setDone(true);
      return;
    }
    setLength(0);
    setDone(false);
    const tick = window.setInterval(() => {
      setLength((prev) => {
        if (prev >= blocks.length) {
          window.clearInterval(tick);
          setDone(true);
          return prev;
        }
        return prev + 1;
      });
    }, 14);
    return () => window.clearInterval(tick);
  }, [playing, blocks, reduce]);

  const visible = blocks.slice(0, length);

  return (
    <div className="min-h-[10.5rem] text-left text-xs leading-relaxed text-[color:var(--text-muted)] sm:text-[13px]">
      {playing || length > 0 ? (
        <pre className="whitespace-pre-wrap font-body">{visible}</pre>
      ) : (
        <p className="text-[color:var(--text-dim)]">
          Örnek seans özetini görmek için panele tıklayın.
        </p>
      )}
      {playing && !done && !reduce ? (
        <span
          className="ml-0.5 inline-block h-3.5 w-0.5 animate-pulse bg-[color:var(--teal-light)] align-middle"
          aria-hidden
        />
      ) : null}
    </div>
  );
}

export function ProductDashboardDemo() {
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(false);

  const handleActivate = useCallback(() => {
    setPlaying(false);
    window.setTimeout(() => setPlaying(true), 40);
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleActivate();
      }
    },
    [handleActivate],
  );

  return (
    <button
      type="button"
      onClick={handleActivate}
      onKeyDown={handleKeyDown}
      aria-label="Terapist paneli önizlemesi — örnek seans özetini oynatmak için tıklayın"
      className={cn(
        "group w-full cursor-pointer overflow-hidden rounded-2xl border text-left transition-all duration-300",
        "border-[color:var(--border)] bg-[#0a0f1c] shadow-[0_24px_80px_-24px_rgba(59,130,246,0.25)]",
        "hover:border-[color:var(--border-hover)] hover:shadow-[0_28px_90px_-20px_rgba(59,130,246,0.35)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--mint)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--bg-primary)]",
        playing && "border-[color:var(--teal-light)]/40 ring-1 ring-[color:var(--teal)]/20",
      )}
    >
      <div className="flex flex-col gap-3 border-b border-[color:var(--border)]/80 px-4 py-4 sm:flex-row sm:items-center sm:justify-between md:px-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[color:var(--teal)]/40 font-display text-sm font-bold text-[color:var(--text-primary)] ring-2 ring-[color:var(--teal-light)]/40">
            {DEMO_PATIENT.initials}
          </div>
          <div>
            <p className="font-display text-sm font-semibold text-[color:var(--text-primary)]">
              {DEMO_PATIENT.name}
            </p>
            <p className="mt-0.5 text-xs text-[color:var(--text-dim)]">
              Seans: {DEMO_PATIENT.session} · Son: {DEMO_PATIENT.lastSession}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 self-end sm:self-center">
          <span className="flex items-center gap-2 rounded-lg border border-[color:var(--mint)]/30 bg-[color:var(--mint)]/15 px-3 py-2 text-[10px] font-medium text-[color:var(--mint)] sm:text-xs">
            <Wand2 size={14} aria-hidden />
            BDT Vaka Kavramsallaştırması
          </span>
          <span className="flex items-center gap-2 rounded-lg bg-emerald-500/90 px-3 py-2 text-[10px] font-semibold text-black/85 sm:text-xs">
            <Video size={14} aria-hidden />
            Seansı Başlat
          </span>
        </div>
      </div>

      <div className="flex gap-1 border-b border-[color:var(--border)]/60 px-2 py-2 md:px-4">
        {TAB_LABELS.map((label, i) => (
          <div
            key={label}
            className={cn(
              "flex-1 rounded-t-md px-1 py-2 text-center text-[9px] leading-tight sm:text-[10px]",
              i === 0
                ? "border-b-2 border-[color:var(--teal-light)] bg-[color:var(--teal)]/10 text-[color:var(--text-primary)]"
                : "text-[color:var(--text-dim)] opacity-60",
            )}
          >
            {label}
          </div>
        ))}
      </div>

      <div className="grid gap-4 p-4 md:grid-cols-[1.65fr_1fr] md:p-5">
        <div className="space-y-4">
          <div className="rounded-xl border border-[color:var(--border)]/70 bg-[color:var(--bg-surface)]/80 p-4 transition-colors group-hover:border-[color:var(--teal)]/25">
            <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[color:var(--text-primary)] sm:text-sm">
                <FileText size={16} className="text-[color:var(--teal-light)]" aria-hidden />
                14. Seans Yapılandırılmış BDT Özeti
              </div>
              <span className="rounded-full bg-amber-400/15 px-2.5 py-1 text-[10px] font-medium text-amber-300/90">
                Onay Bekliyor
              </span>
            </div>

            <TypewriterSummary playing={playing} />

            <div className="mt-4 flex flex-wrap justify-end gap-2">
              <span className="rounded-lg border border-[color:var(--border)] px-3 py-1.5 text-[10px] text-[color:var(--text-dim)]">
                Taslağı Düzenle
              </span>
              <span className="rounded-lg bg-[color:var(--teal)]/80 px-3 py-1.5 text-[10px] font-medium text-white">
                Özeti Onayla & Arşive Kaydet
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-[color:var(--border)]/70 bg-[color:var(--bg-surface)]/80 p-4 opacity-90">
            <p className="mb-2 text-xs font-semibold text-[color:var(--text-primary)]">
              Klinik Seyir Grafiği (Beck Anksiyete ve Depresyon)
            </p>
            <div className="h-28 md:h-32">
              <ChartLines />
            </div>
            <div className="mt-2 flex justify-center gap-4 text-[10px] text-[color:var(--text-dim)]">
              <span className="flex items-center gap-1">
                <span className="h-0.5 w-3 bg-[color:var(--teal-light)]" /> BDI
              </span>
              <span className="flex items-center gap-1">
                <span className="h-0.5 w-3 border-t border-dashed border-red-400/70" /> BAI
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-4 text-left">
          <div className="rounded-xl border border-[color:var(--border)]/70 bg-[color:var(--bg-surface)]/80 p-4">
            <p className="mb-3 text-xs font-semibold text-[color:var(--text-primary)]">
              Onaylanmış Seans Arşivi
            </p>
            <ul className="space-y-2.5">
              {ARCHIVE_ITEMS.map((item) => (
                <li
                  key={item.n}
                  className="flex items-center justify-between gap-2 text-[11px] text-[color:var(--text-muted)]"
                >
                  <span>Seans {item.n}</span>
                  <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 text-[9px] text-emerald-300/90">
                    {item.badge}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
            <p className="mb-2 text-xs font-semibold text-amber-200/90">Sokratik Soru Asistanı</p>
            <p className="text-[10px] font-medium uppercase tracking-wide text-amber-300/80">
              Aktif biliş: «Kesin rezil olacağım»
            </p>
            <ul className="mt-2 space-y-1.5 text-[11px] text-[color:var(--text-muted)]">
              <li>• Bu düşünceyi destekleyen kanıt nedir?</li>
              <li>• Alternatif açıklama ne olabilir?</li>
            </ul>
          </div>

          <div className="rounded-xl border border-[color:var(--border)]/70 bg-[color:var(--bg-surface)]/80 p-4">
            <p className="mb-3 text-xs font-semibold text-[color:var(--text-primary)]">
              Planlanan Ev Ödevleri
            </p>
            <ul className="space-y-2 text-[11px] text-[color:var(--text-muted)]">
              <li className="flex justify-between gap-2">
                <span>Düşünce Kayıt Formu</span>
                <span className="text-sky-300/90">Gönderildi</span>
              </li>
              <li className="flex justify-between gap-2">
                <span>Davranışsal Deney</span>
                <span className="text-amber-300/90">Bekleniyor</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <p className="border-t border-[color:var(--border)]/50 px-4 py-2 text-center text-[10px] text-[color:var(--text-dim)] group-hover:text-[color:var(--text-muted)]">
        {playing ? "Tekrar oynatmak için tıklayın" : "Örnek metni yazdırmak için tıklayın"}
      </p>
    </button>
  );
}
