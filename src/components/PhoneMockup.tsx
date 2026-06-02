import type { DemoCase } from "../data/puchData";

type PhoneMockupProps = {
  demo: DemoCase;
  className?: string;
  showHeaderLabel?: boolean;
};

export function PhoneMockup({ demo, className = "", showHeaderLabel = true }: PhoneMockupProps) {
  return (
    <div className={`relative mx-auto w-full max-w-[420px] ${className}`}>
      <div className="soft-shadow rounded-[2.8rem] border border-[var(--border)] bg-[#f8f3e8] p-2">
        <div className="rounded-[2.35rem] border border-[#c6beaF] bg-[var(--paper)] p-3">
          <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-[#d9d2c5]" />
          <div className="mb-3 flex items-center justify-between px-1 text-[0.64rem] font-semibold uppercase tracking-[0.13em] text-[#7b7f72]">
            <span>09:41</span>
            <span>4G</span>
          </div>
          {showHeaderLabel ? (
            <div className="mb-4 flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[#f0ebdf] px-4 py-2">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--deep-green)]">Puch AI</p>
              <p className="text-[0.67rem] uppercase tracking-[0.14em] text-[var(--muted)]">Forward Assistant</p>
            </div>
          ) : null}
          <div className="space-y-3 rounded-2xl border border-[#ded5c5] bg-[#eee7d7] bg-[linear-gradient(180deg,#f1eadc_0%,#ece4d3_100%)] p-3">
            <div className="ml-auto max-w-[88%] rounded-2xl rounded-br-md bg-[var(--deep-green)] px-3.5 py-3 text-[0.82rem] leading-relaxed text-[var(--paper)]">
              {demo.userMessage}
            </div>
            <div className="max-w-[92%] rounded-2xl rounded-bl-md border border-[var(--border)] bg-[var(--paper)] px-3.5 py-3 text-[0.8rem] leading-relaxed text-[var(--ink)] whitespace-pre-line">
              {demo.puchResponse}
            </div>
            <div className="flex justify-end pt-1">
              <span className="rounded-full border border-[var(--border)] bg-[#f5efe2] px-2.5 py-1 text-[0.62rem] uppercase tracking-[0.14em] text-[var(--muted)]">
                Draft-ready
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
