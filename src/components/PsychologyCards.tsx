import { motion } from "framer-motion";

type PsychologyCardsProps = {
  jobs: string[];
};

export function PsychologyCards({ jobs }: PsychologyCardsProps) {
  return (
    <div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {jobs.map((job, index) => (
          <motion.article
            key={job}
            className="premium-card p-6"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.32 }}
            transition={{ duration: 0.34, delay: index * 0.05 }}
          >
            <p className="eyebrow mb-3">{String(index + 1).padStart(2, "0")}</p>
            <p className="text-[1.06rem] leading-snug">{job}</p>
          </motion.article>
        ))}
      </div>

      <p className="mt-8 max-w-[76ch] text-[1.06rem] text-[var(--muted)]">
        The product should not feel like a chatbot. It should feel like the smartest, most patient person in your
        WhatsApp.
      </p>
    </div>
  );
}
