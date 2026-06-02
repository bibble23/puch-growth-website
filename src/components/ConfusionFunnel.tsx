import { motion } from "framer-motion";

const funnelSteps = [
  "Received confusing thing",
  "Forwarded to Puch",
  "Puch explains",
  "Puch gives next action",
  "User shares simple version",
  "New user enters"
];

export function ConfusionFunnel() {
  return (
    <motion.div
      className="premium-card p-6 sm:p-8"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.38 }}
    >
      <div className="grid gap-3">
        {funnelSteps.map((step, index) => (
          <div
            key={step}
            className="relative rounded-2xl border border-[var(--border)] bg-[#f2ecdf] px-4 py-3 sm:px-5"
            style={{
              width: `calc(100% - ${Math.min(index * 5, 24)}%)`
            }}
          >
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-[var(--deep-green)]">
              {String(index + 1).padStart(2, "0")}
            </p>
            <p className="mt-1 text-[0.96rem]">{step}</p>
          </div>
        ))}
      </div>
      <p className="mt-7 max-w-[72ch] text-[1.03rem] text-[var(--muted)]">
        The shareable output is not just a result. It is distribution.
      </p>
    </motion.div>
  );
}
