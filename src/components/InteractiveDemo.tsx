import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import type { DemoCase } from "../data/puchData";
import { PhoneMockup } from "./PhoneMockup";

type InteractiveDemoProps = {
  demos: DemoCase[];
  selectedId?: string;
  onSelect?: (id: string) => void;
  forwardCount?: number;
};

export function InteractiveDemo({ demos, selectedId, onSelect, forwardCount = 0 }: InteractiveDemoProps) {
  const [localSelectedId, setLocalSelectedId] = useState(demos[0]?.id ?? "");
  const currentId = selectedId ?? localSelectedId;

  const selectedDemo = useMemo(() => demos.find((demo) => demo.id === currentId) ?? demos[0], [currentId, demos]);

  const handleSelect = (id: string) => {
    if (onSelect) {
      onSelect(id);
      return;
    }
    setLocalSelectedId(id);
  };

  const habitScore = selectedDemo.habitStrength === "Strong" ? 90 : selectedDemo.habitStrength === "Growing" ? 76 : 62;

  return (
    <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
      <div className="grid content-start gap-4">
        {demos.map((demo, index) => {
          const active = demo.id === selectedDemo.id;
          return (
            <motion.button
              key={demo.id}
              type="button"
              onClick={() => handleSelect(demo.id)}
              className={`premium-card p-5 text-left ${active ? "border-[var(--deep-green)] bg-[#f0eadc]" : ""}`}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.42 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <div className="flex items-center justify-between">
                <p className="eyebrow mb-2">{String(index + 1).padStart(2, "0")}</p>
                <span className="text-[0.64rem] uppercase tracking-[0.14em] text-[var(--muted)]">{demo.habitStrength}</span>
              </div>
              <h3 className="text-[1.15rem] leading-snug">{demo.label}</h3>
              <p className="mt-2 text-sm text-[var(--muted)]">Tap to preview the forward-to-clarity flow.</p>
              <div className="mt-4 h-1.5 w-full rounded-full bg-[#e7dfd1]">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${active ? "bg-[var(--deep-green)]" : "bg-[#b5b2aa]"}`}
                  style={{ width: `${44 + index * 11}%` }}
                />
              </div>
            </motion.button>
          );
        })}
      </div>

      <div className="lg:sticky lg:top-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedDemo.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28 }}
          >
            <PhoneMockup demo={selectedDemo} />

            <div className="premium-card mt-5 p-5">
              <p className="eyebrow mb-3">Growth Insight</p>
              <p className="text-[0.99rem] text-[var(--muted)]">{selectedDemo.growthInsight}</p>
            </div>

            <div className="premium-card mt-4 grid gap-4 p-5 sm:grid-cols-2">
              <div>
                <p className="eyebrow mb-2">Share Output</p>
                <p className="text-sm text-[var(--muted)]">{selectedDemo.shareOutput}</p>
              </div>
              <div>
                <p className="eyebrow mb-2">Repeat Habit Signal</p>
                <div className="h-2 rounded-full bg-[#e4dccd]">
                  <div className="h-full rounded-full bg-[var(--deep-green)]" style={{ width: `${habitScore}%` }} />
                </div>
                <p className="mt-2 text-sm text-[var(--muted)]">
                  Habit strength: <span className="font-semibold text-[var(--ink)]">{selectedDemo.habitStrength}</span>
                </p>
                <p className="text-sm text-[var(--muted)]">
                  Forward actions in session: <span className="font-semibold text-[var(--ink)]">{forwardCount}</span>
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
