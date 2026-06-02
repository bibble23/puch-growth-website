import { motion } from "framer-motion";
import type { Experiment } from "../data/puchData";

type ExperimentCardsProps = {
  experiments: Experiment[];
};

export function ExperimentCards({ experiments }: ExperimentCardsProps) {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {experiments.map((experiment, index) => (
        <motion.article
          key={experiment.title}
          className="premium-card p-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.35, delay: index * 0.06 }}
        >
          <p className="eyebrow mb-3">Experiment {index + 1}</p>
          <h3 className="mb-4 text-[1.28rem] font-medium leading-tight">{experiment.title}</h3>
          <p className="rounded-xl bg-[#efe8da] px-4 py-3 text-sm text-[#3f463f]">{experiment.activationCta}</p>
          <p className="mt-4 text-sm text-[var(--muted)]">{experiment.mechanic}</p>
          <div className="mt-6 section-divider pt-4">
            <p className="text-sm text-[var(--muted)]">
              <span className="font-semibold text-[var(--ink)]">Goal:</span> {experiment.goal}
            </p>
            <p className="mt-1 text-sm text-[var(--muted)]">
              <span className="font-semibold text-[var(--ink)]">Metric:</span> {experiment.metric}
            </p>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
