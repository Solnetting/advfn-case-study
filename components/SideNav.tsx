"use client";

import { useEffect, useRef, useState } from "react";

const NAV_ITEMS = [
  { id: "intro", label: "Intro" },
  { id: "brief", label: "Brief" },
  { id: "starting-point", label: "Starting Point" },
  { id: "hierarchy", label: "Hierarchy" },
  { id: "layout", label: "Layout" },
  { id: "hero", label: "Hero" },
  { id: "actions", label: "Actions" },
  { id: "trend", label: "Trend" },
  { id: "taxonomy", label: "Taxonomy" },
  { id: "gating", label: "Gating" },
  { id: "ads", label: "Ads" },
  { id: "scalability", label: "Scalability" },
  { id: "responsive", label: "Responsive" },
  { id: "free-vs-paid", label: "Free vs Paid" },
  { id: "summary", label: "Summary" },
];

export default function SideNav() {
  const [active, setActive] = useState("intro");
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const sectionEls = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter(Boolean) as HTMLElement[];

    observerRef.current = new IntersectionObserver(
      (entries) => {
        // find the topmost visible section
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 }
    );

    sectionEls.forEach((el) => observerRef.current!.observe(el));
    return () => observerRef.current?.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* ── Desktop sticky left nav ── */}
      <aside className="hidden lg:flex flex-col sticky top-12 h-fit w-[200px] shrink-0 select-none">
        {/* Project label */}
        <div className="mb-8">
          <p className="text-[10px] font-semibold tracking-[0.12em] uppercase text-[#8a8680] mb-1">
            Case Study
          </p>
          <p className="text-[13px] font-semibold text-[#1a1a1a] leading-tight">
            ADVFN Analyst Ratings
          </p>
        </div>

        <nav className="flex flex-col gap-0.5">
          {NAV_ITEMS.map(({ id, label }, i) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className={`group flex items-center gap-3 py-1.5 px-0 text-left transition-all duration-150 ${
                active === id
                  ? "text-[#111]"
                  : "text-[#8a8680] hover:text-[#3c3c3a]"
              }`}
            >
              {/* Active indicator */}
              <span
                className={`h-px transition-all duration-200 shrink-0 ${
                  active === id
                    ? "w-6 bg-[#111]"
                    : "w-3 bg-[#c8c4bc] group-hover:w-4 group-hover:bg-[#8a8680]"
                }`}
              />
              <span className="text-[12px] leading-none font-medium">
                {label}
              </span>
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div className="mt-8 pt-6 border-t border-[#e2ded8]">
          <p className="text-[10px] text-[#b0ab9f] leading-relaxed">
            Carlos Mera
            <br />
            Product Designer
          </p>
        </div>
      </aside>

      {/* ── Mobile top bar ── */}
      <div className="lg:hidden sticky top-0 z-50 bg-[#faf9f6]/95 backdrop-blur border-b border-[#e2ded8]">
        <div className="flex overflow-x-auto scrollbar-none px-6 py-3 gap-1">
          {NAV_ITEMS.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className={`shrink-0 text-[12px] px-3 py-1.5 rounded-full font-medium transition-all duration-150 ${
                active === id
                  ? "bg-[#111] text-white"
                  : "text-[#8a8680] hover:text-[#111] hover:bg-[#e8e4de]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
