import { motion } from "framer-motion";
import { type ReactNode, useEffect, useMemo, useState } from "react";
import { BehaviorMap } from "./components/BehaviorMap";
import { ChaosToClarity } from "./components/ChaosToClarity";
import { ConfusionFunnel } from "./components/ConfusionFunnel";
import { ConfusionIndex } from "./components/ConfusionIndex";
import { CursorSpotlight } from "./components/CursorSpotlight";
import { EdgeCaseCards } from "./components/EdgeCaseCards";
import { ExperimentCards } from "./components/ExperimentCards";
import { Hero } from "./components/Hero";
import { InteractiveDemo } from "./components/InteractiveDemo";
import { MechanicCards } from "./components/MechanicCards";
import { MetricsGrid } from "./components/MetricsGrid";
import { OpeningConfusionField } from "./components/OpeningConfusionField";
import { PageShell } from "./components/PageShell";
import { ProblemCards } from "./components/ProblemCards";
import { PsychologyCards } from "./components/PsychologyCards";
import { SectionHeader } from "./components/SectionHeader";
import { WhyMe } from "./components/WhyMe";
import {
  artifactChips,
  behaviorToday,
  behaviorWithPuch,
  confusionIndexRows,
  confusionSeeds,
  edgeCases,
  experiments,
  heroSignals,
  interactiveDemos,
  mechanics,
  metricGroups,
  problemCards,
  psychologyJobs
} from "./data/puchData";

type ChapterMeta = {
  id: string;
  number: string;
  title: string;
  navLabel: string;
  teaser: string;
  subtitle?: string;
  preview: string[];
  alwaysOpen?: boolean;
};

const chapters: ChapterMeta[] = [
  {
    id: "chapter-02",
    number: "02",
    title: "From chaos to clarity",
    navLabel: "Transition",
    teaser: "Scattered messages become one repeat action.",
    preview: ["Confusing input", "Forward trigger", "Share-ready output"]
  },
  {
    id: "chapter-03",
    number: "03",
    title: "Puch's problem is not access. It is repeat behavior.",
    navLabel: "Problem",
    teaser: "Access drives trial; habit drives growth.",
    preview: ["Access != retention", "Prompt cold start", "Confusion trigger"]
  },
  {
    id: "chapter-04",
    number: "04",
    title: "First-time AI users do not think in prompts.",
    navLabel: "Psychology",
    teaser: "They ask for relief from uncertainty.",
    preview: ["Urgency check", "Reply confidence", "Next action"]
  },
  {
    id: "chapter-05",
    number: "05",
    title: "India already has a forward-to-solve behavior.",
    navLabel: "Behavior Map",
    teaser: "Swap the helper, keep the behavior.",
    preview: ["Today flow", "Puch flow", "Helper swap"]
  },
  {
    id: "chapter-06",
    number: "06",
    title: "The wedge: Forward It To Puch",
    navLabel: "Wedge",
    teaser: "Narrow trigger. High frequency. Strong repeat.",
    preview: ["Clear activation", "Urgent contexts", "Natural referral"]
  },
  {
    id: "chapter-07",
    number: "07",
    title: "The Indian Confusion Index",
    navLabel: "Index",
    teaser: "Not every use case creates habit equally.",
    subtitle: "Filter by category and repeat potential to spot habit-rich opportunities.",
    preview: ["Category filters", "Habit scores", "Emotion tags"]
  },
  {
    id: "chapter-08",
    number: "08",
    title: "Try the habit loop.",
    navLabel: "Prototype",
    teaser: "One click should feel like a forward-to-solve moment.",
    subtitle:
      "Left: use-case selector. Right: sticky phone response, share output, and repeat-habit signal.",
    preview: ["Sticky phone", "Live response", "Habit signal"],
    alwaysOpen: true
  },
  {
    id: "chapter-09",
    number: "09",
    title: "Loop: confusion -> clarity -> action -> share -> new user",
    navLabel: "System",
    teaser: "The output itself becomes distribution.",
    preview: ["Forward-first onboarding", "Share loop", "Category memory"]
  },
  {
    id: "chapter-10",
    number: "10",
    title: "Edge cases and guardrails",
    navLabel: "Edge Cases",
    teaser: "Habit breaks when trust breaks. Guardrails are product work, not legal footnotes.",
    preview: ["Uncertainty flags", "Tone control", "Language reliability"]
  },
  {
    id: "chapter-11",
    number: "11",
    title: "Three experiments I would test first.",
    navLabel: "Experiments",
    teaser: "Ship narrow tests that reveal habit mechanics quickly.",
    preview: ["Activation test", "Language-share test", "Creator test"]
  },
  {
    id: "chapter-12",
    number: "12",
    title: "Metrics: activation, retention, distribution, trust",
    navLabel: "Metrics",
    teaser: "Measure whether confusion is becoming a trusted repeat habit.",
    preview: ["First forward", "Weekly repeats", "Referral outputs", "Trust signals"]
  },
  {
    id: "chapter-13",
    number: "13",
    title: "Why I built this",
    navLabel: "Why Me",
    teaser: "Behavior diagnosis first, product loops second.",
    preview: ["Operator lens", "Adoption systems", "Growth execution"]
  }
];

type ThesisPoint = {
  id: string;
  claim: string;
  proof: string;
  chapterId: string;
};

const thesisPoints: ThesisPoint[] = [
  {
    id: "thesis-1",
    claim: "Puch's problem is repeat behavior, not access.",
    proof: "People can try AI on WhatsApp, but they do not return unless behavior repeats.",
    chapterId: "chapter-03"
  },
  {
    id: "thesis-2",
    claim: "First-time users do not think in prompts.",
    proof: "They react to confusing inputs they already received and want immediate relief.",
    chapterId: "chapter-04"
  },
  {
    id: "thesis-3",
    claim: "India already forwards confusion to a human helper.",
    proof: "The existing behavior is in-market; the product only swaps the helper.",
    chapterId: "chapter-05"
  },
  {
    id: "thesis-4",
    claim: "Puch replaces that helper with faster, private, multilingual support.",
    proof: "The value moment is quick clarity and a safe next action without social friction.",
    chapterId: "chapter-08"
  },
  {
    id: "thesis-5",
    claim: "Product wedge: Forward It To Puch.",
    proof: "One narrow trigger is easier to remember than ask me anything.",
    chapterId: "chapter-06"
  },
  {
    id: "thesis-6",
    claim: "Loop: confusing input -> clarity -> next action -> shareable output -> new user.",
    proof: "The user gets utility and distribution in the same flow.",
    chapterId: "chapter-09"
  },
  {
    id: "thesis-7",
    claim: "The output itself becomes distribution.",
    proof: "Forwarded summaries recruit the next user at the exact moment of relevance.",
    chapterId: "chapter-09"
  },
  {
    id: "thesis-8",
    claim: "Metrics must track activation, retention, distribution, and trust.",
    proof: "Without trust signals, repeat behavior collapses in sensitive categories.",
    chapterId: "chapter-12"
  }
];

const sectionAnimation = {
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.18 },
  transition: { duration: 0.42, ease: "easeOut" as const }
};

type ChapterShellProps = {
  chapter: ChapterMeta;
  scanMode: boolean;
  isOpen: boolean;
  onToggle: () => void;
  children: ReactNode;
};

function ChapterShell({ chapter, scanMode, isOpen, onToggle, children }: ChapterShellProps) {
  return (
    <motion.section id={chapter.id} data-chapter className="section-divider py-24 sm:py-28" {...sectionAnimation}>
      <SectionHeader number={chapter.number} title={chapter.title} subtitle={chapter.subtitle} />
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-[64ch] text-[1.01rem] text-[var(--muted)]">{chapter.teaser}</p>
        {!chapter.alwaysOpen ? (
          <button
            type="button"
            onClick={onToggle}
            className="rounded-full border border-[var(--border)] bg-[#f1eadc] px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[var(--deep-green)] transition hover:-translate-y-0.5"
          >
            {isOpen || !scanMode ? "Collapse" : "Open chapter"}
          </button>
        ) : null}
      </div>

      {scanMode && !isOpen ? (
        <article className="premium-card p-6">
          <p className="eyebrow mb-4">Quick Take</p>
          <div className="flex flex-wrap gap-2">
            {chapter.preview.map((item) => (
              <span
                key={`${chapter.id}-${item}`}
                className="rounded-full border border-[var(--border)] bg-[#f2ecdf] px-3 py-1.5 text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-[#485148]"
              >
                {item}
              </span>
            ))}
          </div>
        </article>
      ) : (
        children
      )}
    </motion.section>
  );
}

function App() {
  const [scanMode, setScanMode] = useState(true);
  const [selectedThesisId, setSelectedThesisId] = useState(thesisPoints[0]?.id ?? "");
  const [selectedSeedId, setSelectedSeedId] = useState(confusionSeeds[0]?.id ?? "");
  const [selectedDemoId, setSelectedDemoId] = useState(interactiveDemos[0]?.id ?? "");
  const [forwardCount, setForwardCount] = useState(0);
  const [activeChapter, setActiveChapter] = useState(chapters[0]?.id ?? "");
  const [openSections, setOpenSections] = useState<Record<string, boolean>>(() =>
    chapters.reduce<Record<string, boolean>>((acc, chapter) => {
      acc[chapter.id] = Boolean(chapter.alwaysOpen);
      return acc;
    }, {})
  );

  const selectedDemo = useMemo(
    () => interactiveDemos.find((demo) => demo.id === selectedDemoId) ?? interactiveDemos[0],
    [selectedDemoId]
  );
  const selectedThesis = useMemo(
    () => thesisPoints.find((point) => point.id === selectedThesisId) ?? thesisPoints[0],
    [selectedThesisId]
  );

  useEffect(() => {
    const sectionNodes = Array.from(document.querySelectorAll<HTMLElement>("[data-chapter]"));
    if (sectionNodes.length === 0) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target instanceof HTMLElement) {
          setActiveChapter(visible[0].target.id);
        }
      },
      { rootMargin: "-38% 0px -45% 0px", threshold: [0.15, 0.3, 0.5] }
    );

    sectionNodes.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const chapterLookup = useMemo(
    () =>
      chapters.reduce<Record<string, ChapterMeta>>((acc, chapter) => {
        acc[chapter.id] = chapter;
        return acc;
      }, {}),
    []
  );

  const onForwardSeed = (seed: (typeof confusionSeeds)[number]) => {
    setSelectedSeedId(seed.id);
    setSelectedDemoId(seed.demoId);
    setForwardCount((count) => count + 1);
  };

  const onDemoSelect = (id: string) => {
    setSelectedDemoId(id);
    const linkedSeed = confusionSeeds.find((seed) => seed.demoId === id);
    if (linkedSeed) {
      setSelectedSeedId(linkedSeed.id);
    }
    setForwardCount((count) => count + 1);
  };

  const toggleSection = (id: string) => {
    setOpenSections((current) => ({
      ...current,
      [id]: !current[id]
    }));
  };

  const jumpToChapter = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const isOpen = (chapterId: string) => !scanMode || openSections[chapterId];
  const selectedSeed = confusionSeeds.find((seed) => seed.id === selectedSeedId) ?? confusionSeeds[0];

  return (
    <PageShell>
      <CursorSpotlight />

      <OpeningConfusionField
        seeds={confusionSeeds}
        selectedSeedId={selectedSeedId}
        forwardCount={forwardCount}
        onForward={onForwardSeed}
      />

      <Hero
        demo={selectedDemo}
        signals={heroSignals}
        chips={artifactChips}
        activeSignalLabel={selectedSeed.label}
        forwardCount={forwardCount}
      />

      <section className="section-divider py-10">
        <article className="premium-card p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="eyebrow">30-second Growth Argument</p>
            <p className="text-sm text-[var(--muted)]">Click a claim to jump to proof.</p>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {thesisPoints.map((point, index) => {
              const active = point.id === selectedThesis.id;
              return (
                <button
                  key={point.id}
                  type="button"
                  onClick={() => {
                    setSelectedThesisId(point.id);
                    jumpToChapter(point.chapterId);
                  }}
                  className={`rounded-2xl border px-4 py-4 text-left transition ${
                    active
                      ? "border-[var(--deep-green)] bg-[#ebe8df] shadow-[0_10px_24px_rgba(17,19,15,0.08)]"
                      : "border-[var(--border)] bg-[var(--paper)] hover:-translate-y-0.5"
                  }`}
                >
                  <p className="eyebrow mb-2">{String(index + 1).padStart(2, "0")}</p>
                  <p className="text-[0.98rem] leading-snug text-[var(--ink)]">{point.claim}</p>
                </button>
              );
            })}
          </div>
          <div className="mt-4 rounded-2xl border border-[var(--border)] bg-[#eef3ef] p-4 sm:p-5">
            <p className="eyebrow mb-2">Selected proof</p>
            <p className="text-[1rem] text-[var(--deep-green)]">{selectedThesis.proof}</p>
          </div>
        </article>
      </section>

      <section className="section-divider py-8">
        <div className="sticky top-3 z-40 rounded-[1.6rem] border border-[var(--border)] bg-[rgba(255,253,248,0.95)] p-4 shadow-[0_16px_28px_rgba(17,19,15,0.07)] backdrop-blur">
          <div className="flex flex-wrap items-center gap-3">
            <p className="eyebrow">Story Controls</p>
            <p className="text-sm text-[var(--muted)]">Scan claims fast or open chapters in detail.</p>
            <div className="ml-auto flex items-center gap-2">
              <button
                type="button"
                onClick={() => setScanMode(true)}
                className={`rounded-full px-3.5 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] transition ${
                  scanMode
                    ? "bg-[var(--deep-green)] text-[var(--paper)]"
                    : "border border-[var(--border)] bg-[#f3ecde] text-[var(--deep-green)]"
                }`}
              >
                Scan mode
              </button>
              <button
                type="button"
                onClick={() => setScanMode(false)}
                className={`rounded-full px-3.5 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] transition ${
                  !scanMode
                    ? "bg-[var(--deep-green)] text-[var(--paper)]"
                    : "border border-[var(--border)] bg-[#f3ecde] text-[var(--deep-green)]"
                }`}
              >
                Deep dive
              </button>
            </div>
          </div>

          <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
            {chapters.map((chapter) => (
              <button
                key={chapter.id}
                type="button"
                onClick={() => jumpToChapter(chapter.id)}
                className={`shrink-0 rounded-full border px-3 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] transition ${
                  activeChapter === chapter.id
                    ? "border-[var(--deep-green)] bg-[var(--deep-green)] text-[var(--paper)]"
                    : "border-[var(--border)] bg-[#f3ecde] text-[var(--deep-green)] hover:-translate-y-0.5"
                }`}
                aria-current={activeChapter === chapter.id}
              >
                {chapter.number} {chapter.navLabel}
              </button>
            ))}
          </div>
        </div>
      </section>

      <ChapterShell
        chapter={chapterLookup["chapter-02"]}
        scanMode={scanMode}
        isOpen={isOpen("chapter-02")}
        onToggle={() => toggleSection("chapter-02")}
      >
        <ChaosToClarity
          activeLabel={selectedSeed.label}
          shareOutput={selectedDemo.shareOutput}
          habitStrength={selectedDemo.habitStrength}
        />
      </ChapterShell>

      <ChapterShell
        chapter={chapterLookup["chapter-03"]}
        scanMode={scanMode}
        isOpen={isOpen("chapter-03")}
        onToggle={() => toggleSection("chapter-03")}
      >
        <ProblemCards cards={problemCards} />
      </ChapterShell>

      <ChapterShell
        chapter={chapterLookup["chapter-04"]}
        scanMode={scanMode}
        isOpen={isOpen("chapter-04")}
        onToggle={() => toggleSection("chapter-04")}
      >
        <PsychologyCards jobs={psychologyJobs} />
      </ChapterShell>

      <ChapterShell
        chapter={chapterLookup["chapter-05"]}
        scanMode={scanMode}
        isOpen={isOpen("chapter-05")}
        onToggle={() => toggleSection("chapter-05")}
      >
        <BehaviorMap today={behaviorToday} withPuch={behaviorWithPuch} />
      </ChapterShell>

      <ChapterShell
        chapter={chapterLookup["chapter-06"]}
        scanMode={scanMode}
        isOpen={isOpen("chapter-06")}
        onToggle={() => toggleSection("chapter-06")}
      >
        <article className="premium-card grid gap-6 p-7 md:grid-cols-[1.2fr_1fr] md:p-9">
          <p className="max-w-[62ch] text-[1.02rem] text-[var(--muted)]">
            Position the first habit around a narrow behavior: forward anything confusing. It creates a reliable
            trigger the user does not need to invent.
          </p>
          <ul className="grid gap-3 text-[0.93rem] text-[var(--muted)]">
            {[
              "Clear activation moment",
              "Higher urgency contexts",
              "More repeat triggers",
              "More shareable outputs",
              "Language conversion moments",
              "Natural referrals"
            ].map((item) => (
              <li key={item} className="rounded-xl border border-[var(--border)] bg-[#f2ebde] px-4 py-2.5">
                {item}
              </li>
            ))}
          </ul>
        </article>
      </ChapterShell>

      <ChapterShell
        chapter={chapterLookup["chapter-07"]}
        scanMode={scanMode}
        isOpen={isOpen("chapter-07")}
        onToggle={() => toggleSection("chapter-07")}
      >
        <ConfusionIndex rows={confusionIndexRows} />
      </ChapterShell>

      <ChapterShell
        chapter={chapterLookup["chapter-08"]}
        scanMode={scanMode}
        isOpen={true}
        onToggle={() => undefined}
      >
        <InteractiveDemo
          demos={interactiveDemos}
          selectedId={selectedDemoId}
          onSelect={onDemoSelect}
          forwardCount={forwardCount}
        />
      </ChapterShell>

      <ChapterShell
        chapter={chapterLookup["chapter-09"]}
        scanMode={scanMode}
        isOpen={isOpen("chapter-09")}
        onToggle={() => toggleSection("chapter-09")}
      >
        <div className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
          <MechanicCards mechanics={mechanics} />
          <ConfusionFunnel />
        </div>
      </ChapterShell>

      <ChapterShell
        chapter={chapterLookup["chapter-10"]}
        scanMode={scanMode}
        isOpen={isOpen("chapter-10")}
        onToggle={() => toggleSection("chapter-10")}
      >
        <EdgeCaseCards edgeCases={edgeCases} />
      </ChapterShell>

      <ChapterShell
        chapter={chapterLookup["chapter-11"]}
        scanMode={scanMode}
        isOpen={isOpen("chapter-11")}
        onToggle={() => toggleSection("chapter-11")}
      >
        <ExperimentCards experiments={experiments} />
      </ChapterShell>

      <ChapterShell
        chapter={chapterLookup["chapter-12"]}
        scanMode={scanMode}
        isOpen={isOpen("chapter-12")}
        onToggle={() => toggleSection("chapter-12")}
      >
        <MetricsGrid groups={metricGroups} />
      </ChapterShell>

      <ChapterShell
        chapter={chapterLookup["chapter-13"]}
        scanMode={scanMode}
        isOpen={isOpen("chapter-13")}
        onToggle={() => toggleSection("chapter-13")}
      >
        <WhyMe />
      </ChapterShell>
    </PageShell>
  );
}

export default App;
