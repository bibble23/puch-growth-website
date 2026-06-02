import { motion } from "framer-motion";
import type { MetricGroup } from "../data/puchData";

type MetricsGridProps = {
  groups: MetricGroup[];
};

export function MetricsGrid({ groups }: MetricsGridProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {groups.map((group, index) => (
        <motion.article
          key={group.stage}
          className="premium-card p-6"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.34, delay: index * 0.06 }}
        >
          <p className="eyebrow mb-4">{group.stage}</p>
          <ul className="space-y-3">
            {group.metrics.map((metric) => (
              <li key={metric} className="border-b border-[var(--border)] pb-2 text-[0.99rem] text-[var(--muted)] last:border-b-0">
                {metric}
              </li>
            ))}
          </ul>
        </motion.article>
      ))}
    </div>
  );
}
