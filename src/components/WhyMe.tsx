import { motion } from "framer-motion";

export function WhyMe() {
  return (
    <motion.article
      className="premium-card max-w-5xl p-8 sm:p-10"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.4 }}
    >
      <p className="text-[1.1rem] text-[var(--muted)]">
        I&apos;m Shivangi. I&apos;ve worked across product operations, onboarding, customer education, and growth at
        Bridgetown Research, where I helped users adopt complex AI workflows through templates, walkthroughs, demos,
        documentation, and product education.
      </p>
      <p className="mt-5 text-[1.1rem] text-[var(--muted)]">
        This is how I think about growth: start with real behavior, find the repeat trigger, then build the clearest
        loop around it.
      </p>
      <p className="mt-8 eyebrow">Built as a product-growth artifact for Puch AI.</p>
    </motion.article>
  );
}
