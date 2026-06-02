import { motion } from "framer-motion";
import type { EdgeCase } from "../data/puchData";

type EdgeCaseCardsProps = {
  edgeCases: EdgeCase[];
};

export function EdgeCaseCards({ edgeCases }: EdgeCaseCardsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {edgeCases.map((edgeCase, index) => (
        <motion.article
          key={edgeCase.risk}
          className="premium-card p-6"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.35, delay: index * 0.06 }}
        >
          <p className="eyebrow mb-3">Edge case {String(index + 1).padStart(2, "0")}</p>
          <h3 className="mb-3 text-[1.15rem] font-medium">{edgeCase.risk}</h3>
          <div className="grid gap-2">
            <p className="rounded-xl border border-[var(--border)] bg-[#f7f1e4] px-3 py-2 text-sm text-[var(--muted)]">
              <span className="font-semibold text-[var(--ink)]">Failure mode:</span> {edgeCase.whatCouldBreak}
            </p>
            <p className="rounded-xl border border-[var(--border)] bg-[#eaf2ec] px-3 py-2 text-sm text-[var(--muted)]">
              <span className="font-semibold text-[var(--ink)]">Guardrail:</span> {edgeCase.puchGuardrail}
            </p>
            <p className="rounded-xl border border-[var(--border)] bg-[#eef1f0] px-3 py-2 text-sm text-[var(--muted)]">
              <span className="font-semibold text-[var(--ink)]">Habit protection:</span> {edgeCase.habitProtection}
            </p>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
