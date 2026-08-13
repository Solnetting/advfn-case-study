import SideNav from "@/components/SideNav";
import ImageSlot from "@/components/ImageSlot";

/* ── small helpers ────────────────────────────────────────── */

function SectionLabel({ n, text }: { n: string; text: string }) {
  return (
    <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#8a8680] mb-3">
      {n} / {text}
    </p>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-[26px] lg:text-[32px] font-bold tracking-tight text-[#111] leading-[1.2] mb-4">
      {children}
    </h2>
  );
}

function Body({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[15px] leading-[1.75] text-[#3c3c3a] mb-4 max-w-[640px]">
      {children}
    </p>
  );
}

function Callout({
  children,
  variant = "default",
}: {
  children: React.ReactNode;
  variant?: "default" | "green" | "amber";
}) {
  const styles = {
    default: "border-l-[3px] border-[#1a1a1a] bg-[#f5f3ef]",
    green: "border-l-[3px] border-[#228b54] bg-[#f0faf4]",
    amber: "border-l-[3px] border-[#b45309] bg-[#fffbeb]",
  };
  return (
    <div
      className={`${styles[variant]} rounded-r-md px-4 py-3 mb-4 text-[14px] leading-[1.65] text-[#3c3c3a] max-w-[640px]`}
    >
      {children}
    </div>
  );
}

function Divider() {
  return <hr className="border-none border-t border-[#e2ded8] my-16" />;
}

function Tag({
  children,
  color = "gray",
}: {
  children: React.ReactNode;
  color?: "gray" | "green" | "amber" | "blue";
}) {
  const styles = {
    gray: "bg-[#f0ede8] text-[#5a5956]",
    green: "bg-[#eaf7ee] text-[#228b54]",
    amber: "bg-[#fffbeb] text-[#b45309]",
    blue: "bg-[#eff6ff] text-[#2563eb]",
  };
  return (
    <span
      className={`inline-block text-[11px] font-semibold px-2.5 py-1 rounded-full ${styles[color]} mr-2 mb-1`}
    >
      {children}
    </span>
  );
}

/* ── main page ─────────────────────────────────────────────── */

export default function Home() {
  return (
    <div className="min-h-screen bg-[#faf9f6]">
      {/* Mobile nav renders its own sticky bar */}
      <SideNav />

      <div className="max-w-[1180px] mx-auto px-6 lg:px-12 py-12 lg:py-16">
        <div className="flex gap-16 lg:gap-20 items-start">
          {/* The desktop SideNav is rendered inside SideNav component itself */}
          {/* This spacer reserves the left column on desktop */}
          <div className="hidden lg:block w-[200px] shrink-0" aria-hidden />

          {/* ── Content column ────────────────────────────────── */}
          <main className="flex-1 min-w-0">

            {/* ═══════════════════════════════════════════════════
                01 · INTRO / HERO
            ═══════════════════════════════════════════════════ */}
            <section id="intro" className="mb-24">
              <SectionLabel n="01" text="Intro" />

              <h1 className="text-[36px] lg:text-[48px] font-bold tracking-tight text-[#111] leading-[1.1] mb-5">
                Designing the<br />Analyst Ratings Page
              </h1>

              <p className="text-[18px] leading-relaxed text-[#5a5956] font-medium mb-2">
                ADVFN · A new page across five brands
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                <Tag color="gray">ADVFN UK</Tag>
                <Tag color="gray">ADVFN Brazil</Tag>
                <Tag color="gray">InvestorsHub</Tag>
                <Tag color="gray">HotCopper</Tag>
                <Tag color="gray">Stockhouse</Tag>
              </div>

              <Body>
                ADVFN had no Analyst Ratings page. The brief was to design one
                from scratch — a page that works across five brands (ADVFN UK,
                ADVFN Brazil, InvestorsHub, HotCopper, and Stockhouse), serves
                free and paid users appropriately, and integrates advertising
                placements without harming the research experience. The chosen
                reference brand for this case study is <strong>ADVFN UK</strong>.
              </Body>

              <div className="mt-10">
                <ImageSlot
                  asset="hero-full-page.png"
                  caption="Full page overview — the completed ADVFN UK Analyst Ratings design."
                  aspect="wide"
                />
              </div>
            </section>

            <Divider />

            {/* ═══════════════════════════════════════════════════
                02 · BRIEF & CONSTRAINTS
            ═══════════════════════════════════════════════════ */}
            <section id="brief" className="mb-24">
              <SectionLabel n="02" text="Brief" />
              <SectionHeading>The Brief &amp; Constraints</SectionHeading>

              <Body>
                The task was to design a net-new page within an existing
                product shell: the quote header (inheriting the stock header
                and tab navigation), analyst ratings content, gated states for
                premium data, and advertising placements — all responsive
                across desktop, tablet, and mobile.
              </Body>

              <div className="mb-6 max-w-[640px]">
                <h3 className="text-[13px] font-semibold uppercase tracking-wider text-[#8a8680] mb-3">
                  Deliverables
                </h3>
                <ul className="space-y-2">
                  {[
                    "Quote header — stock name, price, change, key stats",
                    "Tab navigation — inheriting existing product chrome",
                    "Analyst ratings content — consensus, price targets, trend, actions, ratings table, estimates, valuation, EPS, risks, highlights, news, FAQ",
                    "Gated states — free vs paid differentiation at column/cell level",
                    "Ad placements — leaderboard and rail, free tier only",
                    "Responsive — desktop, tablet, mobile",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-[14px] text-[#3c3c3a] leading-relaxed"
                    >
                      <span className="mt-[5px] w-1 h-1 rounded-full bg-[#8a8680] shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-6 max-w-[640px]">
                <h3 className="text-[13px] font-semibold uppercase tracking-wider text-[#8a8680] mb-3">
                  Objectives
                </h3>
                <ul className="space-y-2">
                  {[
                    "Usability — clear hierarchy, progressive disclosure, no information overload",
                    "Component scalability — one system, five brand modes via Figma Variables",
                    "Conversion — gated states that create desire rather than frustration",
                    "Considered ad integration — placements that don't interrupt the research flow",
                    "Creative thinking — go beyond the brief where it adds value",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-[14px] text-[#3c3c3a] leading-relaxed"
                    >
                      <span className="mt-[5px] w-1 h-1 rounded-full bg-[#228b54] shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-8 max-w-[640px]">
                <h3 className="text-[13px] font-semibold uppercase tracking-wider text-[#8a8680] mb-3">
                  Constraints logged
                </h3>
                <ul className="space-y-2">
                  {[
                    "Desktop-first — largely laptop resolutions; ~25% mobile, tablet negligible per PM",
                    "Gating is binary — free or paid, no intermediate tier",
                    "Component system must transfer across all five brands via Figma Variables",
                    "Cannot change source data — display labels and ordering are ours to design",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-[14px] text-[#3c3c3a] leading-relaxed"
                    >
                      <span className="mt-[5px] w-1 h-1 rounded-full bg-[#b45309] shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <ImageSlot
                asset="competitor-benchmark.png"
                caption="Competitor benchmark — MarketBeat, TipRanks, Simply Wall St reviewed for content scope and gating patterns."
                aspect="wide"
              />
            </section>

            <Divider />

            {/* ═══════════════════════════════════════════════════
                03 · STARTING POINT
            ═══════════════════════════════════════════════════ */}
            <section id="starting-point" className="mb-24">
              <SectionLabel n="03" text="Starting Point" />
              <SectionHeading>No Page to Start From</SectionHeading>

              <Body>
                ADVFN had no Analyst Ratings page at all — not a dated one,
                not a placeholder. The starting point was a blank tab in an
                existing product and a brief. Competitor research became the
                primary reference: MarketBeat, TipRanks, Simply Wall St, and
                Refinitiv were reviewed for content scope, information
                hierarchy, and gating patterns.
              </Body>

              <Callout>
                <strong>What the competitor audit surfaced:</strong> most
                platforms lead with a verdict (Buy / Hold / Sell equivalent),
                then evidence. Gating varies — TipRanks gates by tier toggle,
                MarketBeat gates at the data-point level. None surface
                analyst actions and consensus trend on the same page as the
                ratings table. That gap became a structural opportunity.
              </Callout>

              <div className="mt-8">
                <ImageSlot
                  asset="competitor-audit.png"
                  caption="Competitor audit — content scope and gating patterns across MarketBeat, TipRanks, Simply Wall St."
                  aspect="wide"
                />
              </div>
            </section>

            <Divider />

            {/* ═══════════════════════════════════════════════════
                04 · INFORMATION HIERARCHY
            ═══════════════════════════════════════════════════ */}
            <section id="hierarchy" className="mb-24">
              <SectionLabel n="04" text="Hierarchy" />
              <SectionHeading>Information Hierarchy</SectionHeading>

              <Body>
                The page is structured around <em>user questions</em>, not
                data categories. A retail investor visiting an analyst ratings
                page has a sequential set of needs: first, a verdict;
                then, evidence; then, forecasts and valuation; finally,
                supporting context. The page maps to that progression.
              </Body>

              <Callout variant="green">
                <strong>Design principle:</strong> the first ~40% of the page
                is decision-oriented — answering &ldquo;should I buy this?&rdquo;
                The lower half shifts to supporting research and context.
                Progression flows: consensus → evidence → forecasts →
                valuation → risks.
              </Callout>

              <div className="mt-6 mb-10 max-w-[640px] space-y-2">
                {[
                  {
                    n: "1",
                    title: "Analyst Consensus + Price Target",
                    q: "Should I buy this?",
                    gate: false,
                  },
                  {
                    n: "2",
                    title: "Price Targets",
                    q: "How much do analysts disagree on the target?",
                    gate: false,
                  },
                  {
                    n: "3",
                    title: "Consensus Trend",
                    q: "Is the analyst view getting better or worse?",
                    gate: false,
                  },
                  {
                    n: "4",
                    title: "Analyst Actions",
                    q: "What has changed recently?",
                    gate: false,
                  },
                  {
                    n: "5",
                    title: "Individual Analyst Ratings",
                    q: "Who is saying what?",
                    gate: false,
                  },
                  {
                    n: "6",
                    title: "Forward Estimates",
                    q: "What do analysts expect the company to earn?",
                    gate: true,
                  },
                  {
                    n: "7",
                    title: "Valuation Multiples",
                    q: "Is the stock expensive or cheap vs those expectations?",
                    gate: true,
                  },
                  {
                    n: "8",
                    title: "EPS Surprise History",
                    q: "Have analysts been right about earnings before?",
                    gate: false,
                  },
                  {
                    n: "9",
                    title: "Key Risks",
                    q: "What could go wrong with the current analyst view?",
                    gate: true,
                  },
                  {
                    n: "10",
                    title: "Financial Highlights",
                    q: "How healthy is the underlying company?",
                    gate: false,
                  },
                  {
                    n: "11",
                    title: "Key Events",
                    q: "What could move the stock next?",
                    gate: false,
                  },
                  {
                    n: "12",
                    title: "Latest News",
                    q: "What is happening with the company right now?",
                    gate: false,
                  },
                  {
                    n: "13",
                    title: "FAQ",
                    q: "What do I need to know about analyst ratings?",
                    gate: false,
                  },
                ].map(({ n, title, q, gate }) => (
                  <div
                    key={n}
                    className="flex gap-4 py-3 border-b border-[#e8e4de] last:border-0"
                  >
                    <span className="text-[11px] font-mono text-[#b0ab9f] w-5 shrink-0 mt-0.5">
                      {n}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-0.5">
                        <span className="text-[14px] font-semibold text-[#111]">
                          {title}
                        </span>
                        {gate && (
                          <span className="text-[10px] font-semibold text-[#b45309] bg-[#fffbeb] px-2 py-0.5 rounded-full border border-[#fde68a]">
                            Gated
                          </span>
                        )}
                      </div>
                      <p className="text-[13px] text-[#8a8680] italic">{q}</p>
                    </div>
                  </div>
                ))}
              </div>

              <ImageSlot
                asset="hierarchy-diagram.png"
                caption="Information hierarchy diagram — question-driven order, gating mapped to sections."
                aspect="wide"
              />
            </section>

            <Divider />

            {/* ═══════════════════════════════════════════════════
                05 · LAYOUT & THE RIGHT RAIL
            ═══════════════════════════════════════════════════ */}
            <section id="layout" className="mb-24">
              <SectionLabel n="05" text="Layout" />
              <SectionHeading>Layout &amp; The Right Rail</SectionHeading>

              <Body>
                A two-column layout with a persistent right rail keeps
                contextual, time-sensitive information visible as the user
                scrolls through the research — giving the page an
                editorial/research feel rather than a flat dashboard.
              </Body>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 max-w-[640px]">
                <div className="bg-[#f5f3ef] rounded-lg p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8a8680] mb-2">
                    Main column
                  </p>
                  <p className="text-[13px] text-[#3c3c3a] leading-relaxed">
                    The research journey — consensus, evidence, forecasts,
                    valuation, risks. Structured around investor questions.
                  </p>
                </div>
                <div className="bg-[#f5f3ef] rounded-lg p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8a8680] mb-2">
                    Right rail
                  </p>
                  <p className="text-[13px] text-[#3c3c3a] leading-relaxed">
                    Persistent context — sticky stock quote (after header
                    scrolls), Latest News, Key Events, Sponsored placement
                    (free tier).
                  </p>
                </div>
              </div>

              <Callout>
                The sticky quote bar in the rail replaces the stock header
                once it scrolls out of view — avoiding duplication while
                keeping price context permanently accessible. The main header
                does not repeat in the rail.
              </Callout>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                <ImageSlot
                  asset="layout-grid.png"
                  caption="Layout grid — main column + right rail proportions."
                  aspect="wide"
                />
                <ImageSlot
                  asset="rail-detail.png"
                  caption="Right rail detail — sticky quote, news, events, sponsored slot."
                  aspect="wide"
                />
              </div>
            </section>

            <Divider />

            {/* ═══════════════════════════════════════════════════
                06 · HERO COMPONENTS
            ═══════════════════════════════════════════════════ */}
            <section id="hero" className="mb-24">
              <SectionLabel n="06" text="Hero" />
              <SectionHeading>
                Hero Components — Consensus + Price Target
              </SectionHeading>

              <Body>
                Analyst Consensus and Price Target are two distinct components
                placed side by side with equal visual weight — not merged, not
                tabbed. They answer different questions and the user needs both
                visible simultaneously.
              </Body>

              <div className="mb-6 max-w-[640px] space-y-4">
                <div>
                  <p className="text-[13px] font-semibold text-[#111] mb-1">
                    Analyst Consensus
                  </p>
                  <p className="text-[14px] text-[#3c3c3a] leading-relaxed">
                    A gauge with five color-coded zones matching the rating
                    taxonomy (Sell → Underperform → Hold → Outperform → Buy),
                    with a needle pointing to the composite score, breakdown
                    bars for each rating category, and No Opinion
                    de-emphasized since it carries no analytical weight.
                  </p>
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-[#111] mb-1">
                    Price Target
                  </p>
                  <p className="text-[14px] text-[#3c3c3a] leading-relaxed">
                    Average consensus target with a high/low fan showing the
                    analyst dispersion range, and upside percentage from
                    current price — the figure investors actually care about.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ImageSlot
                  asset="consensus-component.png"
                  caption="Analyst Consensus — gauge, score, breakdown bars."
                  aspect="wide"
                />
                <ImageSlot
                  asset="price-target-component.png"
                  caption="Price Target — average, high/low fan, upside %."
                  aspect="wide"
                />
              </div>
            </section>

            <Divider />

            {/* ═══════════════════════════════════════════════════
                07 · ANALYST ACTIONS
            ═══════════════════════════════════════════════════ */}
            <section id="actions" className="mb-24">
              <SectionLabel n="07" text="Actions" />
              <SectionHeading>Analyst Actions</SectionHeading>

              <Body>
                A card layout showing each analyst action — upgrade, downgrade,
                new coverage, reiteration — with the rating transition
                (e.g. Hold → Overweight), price target change, firm, analyst
                name, and date. The log makes recent shifts immediately
                legible.
              </Body>

              <div className="mb-4 max-w-[640px]">
                <p className="text-[13px] font-semibold text-[#111] mb-2">
                  Filters
                </p>
                <p className="text-[14px] text-[#3c3c3a] leading-relaxed mb-3">
                  Two pill filters — <strong>Action Type</strong> (All /
                  Upgrades / Downgrades / New Coverage / Reiterations) and{" "}
                  <strong>Date Range</strong> — let users focus without adding
                  table columns. The filter state is surfaced in the chip
                  label, not a separate applied-filters row.
                </p>

                <p className="text-[13px] font-semibold text-[#111] mb-2">
                  Action tooltip
                </p>
                <p className="text-[14px] text-[#3c3c3a] leading-relaxed">
                  Each action card has a tooltip showing the full rating
                  transition and a brief plain-language explanation — extra
                  context for less experienced investors without adding columns
                  to the table.
                </p>
              </div>

              <div className="mt-8">
                <ImageSlot
                  asset="analyst-actions.png"
                  caption="Analyst Actions — card layout, filters, rating transitions."
                  aspect="wide"
                />
              </div>
            </section>

            <Divider />

            {/* ═══════════════════════════════════════════════════
                08 · CONSENSUS TREND
            ═══════════════════════════════════════════════════ */}
            <section id="trend" className="mb-24">
              <SectionLabel n="08" text="Trend" />
              <SectionHeading>Consensus Trend</SectionHeading>

              <Body>
                The headline figure is the upside gap — <strong>+41.9%</strong>
                — not the target number, which is already shown in the Price
                Target component above. The chart tells the trajectory story:
                the gap between current stock price and the mean analyst target
                over 14 weeks.
              </Body>

              <Callout variant="green">
                <strong>Decision rationale:</strong> repeating the target
                number ($314.29) would be redundant. The investor&apos;s next
                question after seeing the target is &ldquo;but has that
                confidence been building or falling?&rdquo; — that&apos;s what
                the trend answers.
              </Callout>

              <div className="mt-8">
                <ImageSlot
                  asset="consensus-trend.png"
                  caption="Consensus Trend — 14-week stock price vs. mean analyst target, upside % as headline."
                  aspect="wide"
                />
              </div>
            </section>

            <Divider />

            {/* ═══════════════════════════════════════════════════
                09 · RATING TAXONOMY PROBLEM
            ═══════════════════════════════════════════════════ */}
            <section id="taxonomy" className="mb-24">
              <SectionLabel n="09" text="Taxonomy" />
              <SectionHeading>Rating Taxonomy Problem</SectionHeading>

              <Body>
                The brief&apos;s rating scale is ordinally correct:{" "}
                <strong>Buy=1, Outperform=2, Hold=3, Underperform=4,
                Sell=5, No Opinion</strong>. But &ldquo;Outperform&rdquo; reads
                semantically stronger than &ldquo;Buy&rdquo; to most
                investors, despite ranking below it. This creates a
                comprehension problem at the gauge and in the breakdown bars.
              </Body>

              <Callout variant="amber">
                <strong>Constraint:</strong> the source data labels cannot be
                changed — they come from the upstream analyst data feed.
                Display labels and visual ordering are ours to design.
              </Callout>

              <div className="mb-6 max-w-[640px] space-y-3">
                <p className="text-[13px] font-semibold text-[#111]">
                  Options considered
                </p>
                {[
                  {
                    label: "Numeric suffix inline",
                    desc: "\"Outperform (2)\" — exposes the ordinal rank without relabelling. Transparent but adds visual noise.",
                    status: "considered",
                  },
                  {
                    label: "Relabel for display",
                    desc: "Remap to \"Strong Buy / Buy / Hold / Sell / Strong Sell\" for display. Cleaner, but diverges from the analyst community's actual language.",
                    status: "considered",
                  },
                  {
                    label: "Position carries order",
                    desc: "Left-to-right position on the gauge and the order of breakdown bars carries the ranking. Labels stay authentic; the visual system communicates the scale.",
                    status: "chosen",
                  },
                ].map(({ label, desc, status }) => (
                  <div
                    key={label}
                    className={`rounded-md p-4 border ${
                      status === "chosen"
                        ? "border-[#228b54] bg-[#f0faf4]"
                        : "border-[#e2ded8] bg-[#f5f3ef]"
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[13px] font-semibold text-[#111]">
                        {label}
                      </span>
                      {status === "chosen" && (
                        <span className="text-[10px] font-semibold text-[#228b54] bg-[#eaf7ee] px-2 py-0.5 rounded-full">
                          Chosen
                        </span>
                      )}
                    </div>
                    <p className="text-[13px] text-[#3c3c3a] leading-relaxed">
                      {desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <ImageSlot
                  asset="taxonomy-options.png"
                  caption="Taxonomy options — three approaches to the Outperform / Buy ordering problem."
                  aspect="wide"
                />
              </div>
            </section>

            <Divider />

            {/* ═══════════════════════════════════════════════════
                10 · FREEMIUM GATING
            ═══════════════════════════════════════════════════ */}
            <section id="gating" className="mb-24">
              <SectionLabel n="10" text="Gating" />
              <SectionHeading>Freemium Gating</SectionHeading>

              <Body>
                Gating is applied at the <strong>column and cell level</strong>
                — not by blurring whole sections or hiding tabs. Free users see
                the structure and partial data; premium columns are clearly
                locked. The goal is to show enough free value to create desire,
                then lock the forward-looking premium data precisely where the
                analyst insight is most actionable.
              </Body>

              <div className="mb-6 max-w-[640px] space-y-3">
                {[
                  {
                    section: "Forward Estimates",
                    locked: "Next Year + Next 12 Months columns",
                    free: "Current Quarter, Next Quarter, Current Year",
                  },
                  {
                    section: "Valuation Multiples",
                    locked: "FY2 + FY3 columns",
                    free: "NTM + FY1",
                  },
                  {
                    section: "Key Risks",
                    locked: "Full section — gated",
                    free: "Section visible, content locked",
                  },
                ].map(({ section, locked, free }) => (
                  <div
                    key={section}
                    className="border border-[#e2ded8] rounded-md p-4 bg-white"
                  >
                    <p className="text-[13px] font-semibold text-[#111] mb-1.5">
                      {section}
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-[#228b54] mb-1">
                          Free
                        </p>
                        <p className="text-[12px] text-[#3c3c3a]">{free}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-[#b45309] mb-1">
                          Locked
                        </p>
                        <p className="text-[12px] text-[#3c3c3a]">{locked}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <Callout>
                <strong>Competitor reference:</strong> MarketBeat locks
                specific data points within visible rows; TipRanks toggles
                free vs premium tiers with a visible tier selector. Neither
                hides whole sections behind a paywall — both show the
                structure. Gated values must be genuinely obscured, not
                faintly readable.
              </Callout>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                <ImageSlot
                  asset="gating-forward-estimates.png"
                  caption="Gating — Forward Estimates with Next Year + Next 12 Months locked."
                  aspect="wide"
                />
                <ImageSlot
                  asset="gating-valuation.png"
                  caption="Gating — Valuation Multiples with FY2 + FY3 locked."
                  aspect="wide"
                />
              </div>
            </section>

            <Divider />

            {/* ═══════════════════════════════════════════════════
                11 · AD INTEGRATION
            ═══════════════════════════════════════════════════ */}
            <section id="ads" className="mb-24">
              <SectionLabel n="11" text="Ads" />
              <SectionHeading>Ad Integration</SectionHeading>

              <Body>
                Ads appear in the <strong>free tier only</strong> — upgrading
                to paid removes all advertising. Leaderboard placements sit
                between major content sections rather than inside them, so
                they interrupt between research steps, not within them. The
                right rail includes a single sponsored placement slot.
              </Body>

              <div className="mb-6 max-w-[640px] space-y-3">
                <div className="border border-[#e2ded8] rounded-md p-4 bg-white">
                  <p className="text-[13px] font-semibold text-[#111] mb-2">
                    Placement rules
                  </p>
                  <ul className="space-y-1.5">
                    {[
                      "Leaderboard between sections — never inside a section or between rows",
                      "Rail sponsored slot — persistent but below news and events",
                      "Ads are not dismissible — removing them is the upgrade lever",
                      "Promo register bar (upgrade CTA) is separate from ad placements",
                    ].map((r) => (
                      <li
                        key={r}
                        className="flex gap-2.5 text-[13px] text-[#3c3c3a] leading-relaxed"
                      >
                        <span className="mt-[5px] w-1 h-1 rounded-full bg-[#b45309] shrink-0" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8">
                <ImageSlot
                  asset="ad-placement.png"
                  caption="Ad placement — leaderboard between sections, rail sponsored slot, free tier only."
                  aspect="wide"
                />
              </div>
            </section>

            <Divider />

            {/* ═══════════════════════════════════════════════════
                12 · COMPONENT SCALABILITY
            ═══════════════════════════════════════════════════ */}
            <section id="scalability" className="mb-24">
              <SectionLabel n="12" text="Scalability" />
              <SectionHeading>
                Component Scalability Across 5 Brands
              </SectionHeading>

              <Body>
                One component set serves all five brands through a two-tier
                Figma Variables system: <strong>Primitives</strong> (raw
                values — specific hex codes, font sizes, radii) and{" "}
                <strong>Tokens</strong> (semantic, per-brand modes —
                e.g. <code className="text-[13px] bg-[#f0ede8] px-1.5 py-0.5 rounded font-mono">color/surface/card</code>
                resolves to a different primitive per brand). Typography is
                bound via Figma Text Styles with variables inside.
              </Body>

              <div className="mb-6 max-w-[640px]">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#f5f3ef] rounded-lg p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8a8680] mb-2">
                      Collection 1 — Primitives
                    </p>
                    <p className="text-[13px] text-[#3c3c3a] leading-relaxed">
                      Raw values. Shared across brands. Not applied directly
                      to components.
                    </p>
                  </div>
                  <div className="bg-[#f5f3ef] rounded-lg p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8a8680] mb-2">
                      Collection 2 — Tokens
                    </p>
                    <p className="text-[13px] text-[#3c3c3a] leading-relaxed">
                      Semantic names, five brand modes. Applied to every
                      component. Switch mode = rebrand.
                    </p>
                  </div>
                </div>
              </div>

              <Callout variant="green">
                <strong>Result:</strong> switching from ADVFN UK to HotCopper
                (for example) is a single mode change in Figma — no rebuilding,
                no duplicating components. Typography, color, radius, and
                spacing all update through variables.
              </Callout>

              <div className="mt-8">
                <ImageSlot
                  asset="brand-theming.png"
                  caption="Same component set across five brand modes — ADVFN UK, Brazil, InvestorsHub, HotCopper, Stockhouse."
                  aspect="wide"
                />
              </div>
            </section>

            <Divider />

            {/* ═══════════════════════════════════════════════════
                13 · RESPONSIVE
            ═══════════════════════════════════════════════════ */}
            <section id="responsive" className="mb-24">
              <SectionLabel n="13" text="Responsive" />
              <SectionHeading>Responsive</SectionHeading>

              <Body>
                Desktop-first design reflects the traffic split: laptop
                resolutions dominate, mobile accounts for ~25% of sessions,
                and tablet is effectively negligible. Tablet is treated as a
                narrowed desktop — often used split-screen alongside a broker
                — rather than as a distinct breakpoint requiring its own layout
                system.
              </Body>

              <div className="mb-6 max-w-[640px] space-y-3">
                {[
                  {
                    bp: "Desktop (laptop+)",
                    note: "Full two-column layout with rail. Primary design target.",
                    priority: "Primary",
                  },
                  {
                    bp: "Tablet",
                    note: "Treated as a narrowed desktop — rail collapses below main column. No distinct breakpoint system.",
                    priority: "Secondary",
                  },
                  {
                    bp: "Mobile (~25%)",
                    note: "Single column. Rail content (news, events) moves below main content. Sticky top nav bar replaces side nav.",
                    priority: "Required",
                  },
                ].map(({ bp, note, priority }) => (
                  <div
                    key={bp}
                    className="border border-[#e2ded8] rounded-md p-4 bg-white"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-[13px] font-semibold text-[#111]">
                        {bp}
                      </p>
                      <span className="text-[10px] font-semibold text-[#8a8680] bg-[#f0ede8] px-2 py-0.5 rounded-full">
                        {priority}
                      </span>
                    </div>
                    <p className="text-[13px] text-[#3c3c3a] leading-relaxed">
                      {note}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                <ImageSlot
                  asset="responsive-desktop.png"
                  caption="Desktop — full two-column layout with persistent right rail."
                  aspect="wide"
                />
                <ImageSlot
                  asset="responsive-mobile.png"
                  caption="Mobile — single column, sticky top nav, rail content reordered."
                  aspect="tall"
                />
              </div>
            </section>

            <Divider />

            {/* ═══════════════════════════════════════════════════
                14 · FREE vs PAID
            ═══════════════════════════════════════════════════ */}
            <section id="free-vs-paid" className="mb-24">
              <SectionLabel n="14" text="Free vs Paid" />
              <SectionHeading>Full Page — Free vs Paid</SectionHeading>

              <Body>
                The two states of the full page side by side: free tier
                (ad placements active, premium columns locked with upgrade
                prompt) and paid tier (ads removed, all columns unlocked,
                Key Risks section revealed, no promo bars).
              </Body>

              <Callout>
                The gating pattern ensures free users are never confronted with
                a blank wall — they always see the data structure and enough
                content to understand the value of what they&apos;re missing.
                The lock icon and upgrade nudge appear in-context, at the point
                of need.
              </Callout>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                <ImageSlot
                  asset="full-page-free.png"
                  caption="Free tier — ads active, premium columns locked, upgrade nudge in-context."
                  aspect="tall"
                />
                <ImageSlot
                  asset="full-page-paid.png"
                  caption="Paid tier — ads removed, all columns unlocked, full Key Risks section."
                  aspect="tall"
                />
              </div>
            </section>

            <Divider />

            {/* ═══════════════════════════════════════════════════
                15 · SUMMARY
            ═══════════════════════════════════════════════════ */}
            <section id="summary" className="mb-24">
              <SectionLabel n="15" text="Summary" />
              <SectionHeading>Summary</SectionHeading>

              <Body>
                The redesign replaces a flat, data-driven page with a
                question-driven research journey — structured around what an
                investor actually needs to know, in the order they need to
                know it. The component system scales to five brands via Figma
                Variables, gating is precise at the column/cell level, and
                ads are placed to interrupt between steps rather than within
                them.
              </Body>

              <div className="mb-8 max-w-[640px]">
                <h3 className="text-[13px] font-semibold uppercase tracking-wider text-[#8a8680] mb-3">
                  What a live handoff would need next
                </h3>
                <ul className="space-y-2">
                  {[
                    "Confirm availability of previous price target data (required for actions log — without it, the target change column shows current only)",
                    "Per-stock news feed API — the rail News card needs a live data source, not static content",
                    "Logo sourcing across all five brands — each brand has its own asset pipeline",
                    "Confirm analyst action taxonomy with data team — Reiteration vs Maintain naming varies by provider",
                    "Accessibility pass — colour contrast at the gauge zones, focus states on gated cells",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-[14px] text-[#3c3c3a] leading-relaxed"
                    >
                      <span className="mt-[6px] w-1.5 h-1.5 rounded-full border border-[#8a8680] shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[#e2ded8] pt-8 max-w-[640px]">
                <p className="text-[13px] text-[#8a8680]">
                  Carlos Mera · Product Designer
                  <br />
                  ADVFN Analyst Ratings · 2026
                </p>
              </div>
            </section>

          </main>
        </div>
      </div>
    </div>
  );
}
