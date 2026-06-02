import { motion } from "framer-motion";
import type { InfoCard } from "../data/puchData";

type ProblemCardsProps = {
  cards: InfoCard[];
};

export function ProblemCards({ cards }: ProblemCardsProps) {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {cards.map((card, index) => (
        <motion.article
          key={card.title}
          className="premium-card p-7"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.35, delay: index * 0.07 }}
        >
          <h3 className="mb-3 text-[1.42rem] font-medium leading-tight">{card.title}</h3>
          <p className="text-[1rem] text-[var(--muted)]">{card.copy}</p>
        </motion.article>
      ))}
    </div>
  );
}
