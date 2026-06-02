import { motion } from "framer-motion";

type ChaosToClarityProps = {
  activeLabel: string;
  shareOutput: string;
  habitStrength: "Strong" | "Growing" | "Moderate";
};

const stages = ["Confusing message", "Forward action", "Puch helper", "Useful response", "Share + repeat"];

export function ChaosToClarity({ activeLabel, shareOutput, habitStrength }: ChaosToClarityProps) {
  return (
    <motion.div
      className="premium-card overflow-hidden"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.4 }}
    >
      <div className="grid gap-0 lg:grid-cols-[0.86fr_1.14fr]">
        <div className="border-b border-[var(--border)] bg-[#f2eadc] p-6 lg:border-b-0 lg:border-r lg:p-7">
          <p className="eyebrow mb-3">Chaos Signal</p>
          <h3 className="text-[1.28rem] font-medium leading-tight">{activeLabel}</h3>
          <p className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--paper)] px-4 py-3 text-sm text-[var(--muted)]">
            Incoming uncertainty should not require user creativity. It should require one forward action.
          </p>
        </div>

        <div className="p-6 lg:p-7">
          <p className="eyebrow mb-4">Chaos to Clarity Engine</p>
          <div className="grid gap-2">
            {stages.map((stage, index) => (
              <div key={stage} className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full border border-[var(--deep-green)] bg-[#e5efe9] text-center text-[0.68rem] font-semibold leading-8 text-[var(--deep-green)]">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div className="h-0.5 flex-1 bg-[#d7d0c4]" />
                <p className="w-[48%] rounded-xl border border-[var(--border)] bg-[#f8f3e8] px-3 py-2 text-sm text-[var(--ink)]">
                  {stage}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-2xl border border-[var(--border)] bg-[#eef3ef] p-4">
            <p className="text-[0.66rem] font-semibold uppercase tracking-[0.15em] text-[var(--deep-green)]">Share-ready Output</p>
            <p className="mt-1 text-sm text-[var(--ink)]">{shareOutput}</p>
            <p className="mt-2 text-[0.68rem] uppercase tracking-[0.14em] text-[var(--muted)]">
              Habit signal: {habitStrength}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
