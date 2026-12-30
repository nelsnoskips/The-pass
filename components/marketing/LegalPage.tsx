import type { ReactNode } from "react";

/** Shared shell for legal pages: dark title band under the fixed header,
 *  then a bone reading column. */
export function LegalPage({
  label,
  title,
  updated,
  children,
}: {
  label: string;
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <div className="bg-[#F7F6F2]">
      <header className="bg-[#0E1014] px-5 pb-16 pt-36 sm:px-8 sm:pt-44">
        <div className="mx-auto max-w-[760px]">
          <p className="mk-label text-[#8295FF]">{label}</p>
          <h1 className="mt-5 font-semibold tracking-[-0.03em] text-[42px] leading-[1.05] text-[#F7F6F2] sm:text-[56px]">
            {title}
          </h1>
          <p className="mt-5 text-[13px] text-[#F7F6F2]/50">Last updated {updated}</p>
        </div>
      </header>
      <article className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-[760px] space-y-10">{children}</div>
      </article>
    </div>
  );
}

export function LegalSection({
  heading,
  children,
}: {
  heading: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 className="font-semibold tracking-[-0.02em] text-[22px] leading-tight text-[#0E1014]">
        {heading}
      </h2>
      <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-[#0E1014]/75">
        {children}
      </div>
    </section>
  );
}
