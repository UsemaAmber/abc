import type { ReactNode } from "react";

type Props = {
  id: string;
  title: string;
  description?: string;
  children: ReactNode;
};

export function SectionWrapper({ id, title, description, children }: Props) {
  return (
    <section id={id} className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-400">{title}</p>
          {description ? (
            <p className="mt-4 text-3xl font-semibold tracking-tight text-slate-100 sm:text-4xl">
              {description}
            </p>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}
