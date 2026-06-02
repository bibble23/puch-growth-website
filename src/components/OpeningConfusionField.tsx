import { motion } from "framer-motion";
import type { ConfusionSeed } from "../data/puchData";

type OpeningConfusionFieldProps = {
  seeds: ConfusionSeed[];
  selectedSeedId: string;
  forwardCount: number;
  onForward: (seed: ConfusionSeed) => void;
};

const habitStages = ["Scattered message", "Forwarded to Puch", "Clarified response", "Share-ready output", "Repeat habit"];

export function OpeningConfusionField({ seeds, selectedSeedId, forwardCount, onForward }: OpeningConfusionFieldProps) {
  const selected = seeds.find((seed) => seed.id === selectedSeedId) ?? seeds[0];
  const activeStage = Math.min(habitStages.length, Math.max(1, 1 + Math.floor(forwardCount / 2)));

  return (
    <section className="grid min-h-[84vh] items-center gap-8 py-12 lg:grid-cols-[1.2fr_0.8fr]">
      <div>
        <p className="eyebrow mb-4">Confusion Field</p>
        <h2 className="section-headline max-w-[13ch]">This is where habit starts: confusion already in motion.</h2>
        <p className="mt-4 max-w-[68ch] text-[1rem] text-[var(--muted)]">
          Click any incoming fragment and forward it. The system should turn scattered uncertainty into a reliable
          repeat action.
        </p>

        <div className="relative mt-8 hidden min-h-[420px] rounded-[2rem] border border-[var(--border)] bg-[#f2ecde] lg:block">
          {seeds.map((seed, index) => {
            const selectedCard = seed.id === selectedSeedId;
            return (
              <motion.button
                key={seed.id}
                type="button"
                onClick={() => onForward(seed)}
                className={`absolute w-[230px] rounded-2xl border px-4 py-3 text-left transition ${
                  selectedCard
                    ? "border-[var(--deep-green)] bg-[var(--paper)] shadow-[0_16px_30px_rgba(17,19,15,0.11)]"
                    : "border-[#d7cfbf] bg-[#f8f3e7]"
                }`}
                style={{ top: seed.top, left: seed.left, rotate: `${seed.rotate}deg` }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.06 }}
                whileHover={{ y: -4 }}
              >
                <p className="eyebrow mb-2">{seed.label}</p>
                <p className="text-[0.92rem] leading-snug text-[var(--ink)]">{seed.excerpt}</p>
                <p className="mt-2 text-[0.68rem] uppercase tracking-[0.13em] text-[var(--muted)]">{seed.emotion}</p>
              </motion.button>
            );
          })}
        </div>

        <div className="mt-6 grid gap-3 lg:hidden">
          {seeds.map((seed) => {
            const selectedCard = seed.id === selectedSeedId;
            return (
              <button
                key={`mobile-${seed.id}`}
                type="button"
                onClick={() => onForward(seed)}
                className={`rounded-2xl border px-4 py-3 text-left ${
                  selectedCard ? "border-[var(--deep-green)] bg-[var(--paper)]" : "border-[var(--border)] bg-[#f8f2e5]"
                }`}
              >
                <p className="eyebrow mb-2">{seed.label}</p>
                <p className="text-sm text-[var(--ink)]">{seed.excerpt}</p>
              </button>
            );
          })}
        </div>
      </div>

      <aside className="premium-card p-6 sm:p-7">
        <p className="eyebrow mb-3">Forward Console</p>
        <h3 className="text-[1.32rem] font-medium">Selected: {selected.label}</h3>
        <p className="mt-2 text-sm text-[var(--muted)]">{selected.excerpt}</p>
        <p className="mt-2 text-[0.7rem] uppercase tracking-[0.14em] text-[var(--muted)]">Emotion: {selected.emotion}</p>

        <div className="mt-6 grid gap-2">
          {habitStages.map((stage, index) => {
            const stageNumber = index + 1;
            const active = stageNumber <= activeStage;
            return (
              <div
                key={stage}
                className={`rounded-xl border px-3 py-2 text-sm transition ${
                  active ? "border-[var(--deep-green)] bg-[#e8f0eb] text-[var(--deep-green)]" : "border-[var(--border)] bg-[#f6f1e4] text-[var(--muted)]"
                }`}
              >
                <span className="mr-2 text-[0.68rem] font-semibold uppercase tracking-[0.14em]">{String(stageNumber).padStart(2, "0")}</span>
                {stage}
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-sm text-[var(--muted)]">
          Forward actions in this session: <span className="font-semibold text-[var(--ink)]">{forwardCount}</span>
        </p>
      </aside>
    </section>
  );
}
