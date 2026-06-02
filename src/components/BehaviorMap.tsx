import { motion } from "framer-motion";

type BehaviorMapProps = {
  today: string[];
  withPuch: string[];
};

function Lane({ label, steps, emphasis }: { label: string; steps: string[]; emphasis: string }) {
  return (
    <div className="premium-card overflow-hidden">
      <div className="flex items-center justify-between border-b border-[var(--border)] bg-[#f0e9db] px-6 py-4 sm:px-8">
        <p className="eyebrow">{label}</p>
        <p className="text-xs uppercase tracking-[0.13em] text-[var(--muted)]">{emphasis}</p>
      </div>
      <div className="flex flex-wrap items-center gap-3 px-6 py-6 sm:px-8 sm:py-7">
        {steps.map((step, index) => (
          <div key={`${label}-${step}`} className="flex items-center gap-3">
            <article className="min-w-[166px] max-w-[250px] rounded-2xl border border-[var(--border)] bg-[var(--paper)] px-4 py-3">
              <p className="mb-1 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-[var(--deep-green)]">
                {String(index + 1).padStart(2, "0")}
              </p>
              <p className="text-[0.96rem] leading-snug">{step}</p>
            </article>
            {index < steps.length - 1 ? (
              <span className="text-[1.08rem] text-[var(--deep-green)]" aria-hidden="true">
                →
              </span>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}

export function BehaviorMap({ today, withPuch }: BehaviorMapProps) {
  return (
    <motion.div
      className="space-y-4"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.28 }}
      transition={{ duration: 0.38 }}
    >
      <Lane label="Today" steps={today} emphasis="Human helper dependency" />

      <div className="rounded-2xl border border-dashed border-[#b8beaf] bg-[#edf2ee] px-5 py-3 text-sm text-[var(--deep-green)]">
        Swap point: behavior stays the same, but helper becomes faster, private, and multilingual.
      </div>

      <Lane label="With Puch" steps={withPuch} emphasis="Product-native helper swap" />
    </motion.div>
  );
}
