import { motion } from "framer-motion";
import type { ArtifactChip, DemoCase, HeroSignal } from "../data/puchData";
import { PhoneMockup } from "./PhoneMockup";

type HeroProps = {
  demo: DemoCase;
  signals: HeroSignal[];
  chips: ArtifactChip[];
  activeSignalLabel: string;
  forwardCount: number;
};

export function Hero({ demo, signals, chips, activeSignalLabel, forwardCount }: HeroProps) {
  return (
    <section className="grid min-h-[92vh] items-center gap-14 py-10 lg:grid-cols-[1.02fr_0.98fr]">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
      >
        <div className="mb-6 flex flex-wrap items-center gap-4">
          <p className="eyebrow">01</p>
          <p className="eyebrow">Repeat-behavior Wedge</p>
        </div>
        <h1 className="display-headline max-w-[13ch]">Don&apos;t ask users to prompt. Let them forward confusion.</h1>
        <p className="mt-8 max-w-[62ch] text-[1.07rem] text-[var(--muted)]">
          Puch&apos;s problem is not access. It is repeat behavior. The wedge is one action: forward confusing inputs
          and get a clear next step.
        </p>

        <div className="mt-9 grid gap-3 sm:grid-cols-3">
          {signals.map((signal) => (
            <article key={signal.label} className="premium-card p-4 sm:p-5">
              <p className="eyebrow mb-2">{signal.label}</p>
              <p className="text-[1.02rem] font-medium leading-tight">{signal.value}</p>
              <p className="mt-2 text-sm text-[var(--muted)]">{signal.note}</p>
            </article>
          ))}
        </div>
      </motion.div>

      <motion.div
        className="relative lg:sticky lg:top-16"
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.12, ease: "easeOut" }}
      >
        <div className="pointer-events-none absolute -inset-5 hidden rounded-[3.4rem] border border-[var(--border)] lg:block" />
        <div className="pointer-events-none absolute -right-4 -top-4 hidden h-16 w-16 rounded-full border border-[var(--border)] bg-[#f1e9dc] lg:block" />
        <div className="mb-4 flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[#f2ebde] px-4 py-2 text-[0.72rem] uppercase tracking-[0.14em] text-[var(--deep-green)]">
          <span>Live Forward: {activeSignalLabel}</span>
          <span>Session forwards: {forwardCount}</span>
        </div>
        <PhoneMockup demo={demo} />
        <div className="pointer-events-none mt-5 hidden grid-cols-3 gap-3 lg:grid">
          {chips.map((chip) => (
            <article key={chip.label} className="rounded-2xl border border-[var(--border)] bg-[#f3ecdf] px-3 py-3">
              <p className="eyebrow mb-1">{chip.label}</p>
              <p className="text-xs leading-relaxed text-[var(--muted)]">{chip.copy}</p>
            </article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
