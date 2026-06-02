import type { ReactNode } from "react";

type PageShellProps = {
  children: ReactNode;
};

export function PageShell({ children }: PageShellProps) {
  return (
    <main className="relative overflow-x-clip bg-[var(--cream)] text-[var(--ink)]">
      <div className="relative z-10 mx-auto max-w-[1240px] px-4 sm:px-8 lg:px-12">{children}</div>
    </main>
  );
}
