import { motion } from "framer-motion";
import type { Mechanic } from "../data/puchData";

type MechanicCardsProps = {
  mechanics: Mechanic[];
};

export function MechanicCards({ mechanics }: MechanicCardsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {mechanics.map((mechanic, index) => (
        <motion.article
          key={mechanic.title}
          className="premium-card p-7"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.34, delay: index * 0.06 }}
        >
          <p className="eyebrow mb-3">{String(index + 1).padStart(2, "0")}</p>
          <h3 className="mb-3 text-[1.3rem] font-medium leading-tight">{mechanic.title}</h3>
          <p className="text-[1rem] text-[var(--muted)]">{mechanic.copy}</p>
        </motion.article>
      ))}
    </div>
  );
}
