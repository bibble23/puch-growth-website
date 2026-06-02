import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import type { ConfusionRow } from "../data/puchData";

type ConfusionIndexProps = {
  rows: ConfusionRow[];
};

type FilterKey = "All" | "High Repeat" | string;

function RepeatTag({ value }: { value: ConfusionRow["repeatPotential"] }) {
  const className =
    value === "High"
      ? "bg-[#dde7df] text-[#1e3a2f]"
      : value === "Medium"
        ? "bg-[#ece6d8] text-[#5e543f]"
        : "bg-[#f1ece2] text-[#5f6158]";

  return <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] ${className}`}>{value}</span>;
}

function scoreWidth(score: number) {
  return `${Math.max(14, Math.min(score, 100))}%`;
}

export function ConfusionIndex({ rows }: ConfusionIndexProps) {
  const categories = useMemo(() => Array.from(new Set(rows.map((row) => row.category))), [rows]);
  const filters = useMemo<FilterKey[]>(() => ["All", "High Repeat", ...categories], [categories]);
  const [activeFilter, setActiveFilter] = useState<FilterKey>("All");

  const filteredRows = useMemo(() => {
    if (activeFilter === "All") {
      return rows;
    }
    if (activeFilter === "High Repeat") {
      return rows.filter((row) => row.repeatPotential === "High");
    }
    return rows.filter((row) => row.category === activeFilter);
  }, [activeFilter, rows]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.4 }}
    >
      <div className="mb-5 flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActiveFilter(filter)}
            className={`rounded-full border px-3 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] transition ${
              activeFilter === filter
                ? "border-[var(--deep-green)] bg-[var(--deep-green)] text-[var(--paper)]"
                : "border-[var(--border)] bg-[#f3ecde] text-[var(--deep-green)]"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="hidden overflow-hidden rounded-[1.8rem] border border-[var(--border)] bg-[var(--paper)] md:block">
        <table className="w-full border-collapse text-left">
          <thead className="border-b border-[var(--border)] bg-[#efe9dc]">
            <tr>
              {["#", "Confusing thing", "Emotion + category", "Puch job", "Repeat", "Habit score"].map((heading) => (
                <th key={heading} className="px-5 py-4 text-[0.69rem] font-semibold uppercase tracking-[0.18em] text-[var(--deep-green)]">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredRows.map((row, index) => (
              <tr key={row.confusingThing} className={index < filteredRows.length - 1 ? "border-b border-[var(--border)]" : ""}>
                <td className="px-5 py-4 text-sm text-[var(--muted)]">{String(index + 1).padStart(2, "0")}</td>
                <td className="px-5 py-4 text-[1.02rem] font-medium">
                  <p>{row.confusingThing}</p>
                  <p className="mt-1 text-xs text-[var(--muted)]">{row.currentBehavior}</p>
                </td>
                <td className="px-5 py-4">
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full bg-[#ebe4d5] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#655b45]">
                      {row.emotion}
                    </span>
                    <span className="rounded-full bg-[#e7ece8] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#365343]">
                      {row.category}
                    </span>
                  </div>
                </td>
                <td className="px-5 py-4">
                  <span className="rounded-full bg-[#e8f0eb] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--deep-green)]">
                    {row.puchJob}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <RepeatTag value={row.repeatPotential} />
                </td>
                <td className="px-5 py-4">
                  <div className="h-2 w-[120px] rounded-full bg-[#e4dccd]">
                    <div className="h-full rounded-full bg-[var(--deep-green)]" style={{ width: scoreWidth(row.habitScore) }} />
                  </div>
                  <p className="mt-1 text-xs text-[var(--muted)]">{row.habitScore}/100</p>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-4 md:hidden">
        {filteredRows.map((row) => (
          <article key={`mobile-${row.confusingThing}`} className="premium-card p-5">
            <div className="mb-2 flex items-center justify-between">
              <h3 className="text-[1.14rem] font-medium">{row.confusingThing}</h3>
              <RepeatTag value={row.repeatPotential} />
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-[#ebe4d5] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#655b45]">
                {row.emotion}
              </span>
              <span className="rounded-full bg-[#e7ece8] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#365343]">
                {row.category}
              </span>
              <span className="rounded-full bg-[#e8f0eb] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--deep-green)]">
                {row.puchJob}
              </span>
            </div>
            <p className="mt-3 text-sm text-[var(--muted)]">{row.currentBehavior}</p>
            <div className="mt-3 h-2 rounded-full bg-[#e4dccd]">
              <div className="h-full rounded-full bg-[var(--deep-green)]" style={{ width: scoreWidth(row.habitScore) }} />
            </div>
          </article>
        ))}
      </div>
    </motion.div>
  );
}
