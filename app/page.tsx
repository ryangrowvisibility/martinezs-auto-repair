"use client";

import { useState } from "react";

const PHONE = "(760) 777-3275";
const PHONE_HREF = "tel:+17607773275";
const ADDRESS = "84169 Indio Blvd, Indio, CA 92201";
const MAP_SRC =
  "https://maps.google.com/maps?q=84169+Indio+Blvd,+Indio,+CA+92201&output=embed";

const NAV = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#compare" },
  { label: "How It Works", href: "#process" },
  { label: "Reviews", href: "#reviews" },
  { label: "Visit", href: "#visit" },
];

const SERVICES = [
  {
    n: "01",
    title: "Air Conditioning Service & Repair",
    body:
      "Our core specialty, and the one that matters most in the Coachella Valley. We diagnose the actual fault — compressor, condenser, refrigerant charge, or a worn seal — and physically show you what's wrong before we touch it. Then we bring it back to cold at a fraction of dealership pricing.",
    tags: ["A/C diagnostics", "Recharge", "Compressor"],
  },
  {
    n: "02",
    title: "Full-Service Auto Repair",
    body:
      "A complete shop for foreign and domestic vehicles. Routine maintenance, major mechanical work, and everything between — handled in one place by technicians who explain the job in plain language instead of a parts list you can't read.",
    tags: ["Maintenance", "Foreign & domestic", "Major repair"],
  },
  {
    n: "03",
    title: "Engine Repair & Diagnostics",
    body:
      "Check-engine lights, rough idles, power loss, strange noises. We run a real diagnosis, find the root cause, and quote the repair clearly before any work begins — no guesswork, no padding the ticket.",
    tags: ["Engine", "Check-engine", "Diagnosis"],
  },
  {
    n: "04",
    title: "Brake Service",
    body:
      "Pads, rotors, lines, and the squeal or pull you've been ignoring. We inspect the whole system, tell you what genuinely needs attention now versus what can wait, and get you stopping safely again.",
    tags: ["Brakes", "Rotors", "Safety"],
  },
  {
    n: "05",
    title: "Truck & Motorhome Repair",
    body:
      "Bigger rigs welcome. We service trucks and motorhomes alongside passenger cars, so the family hauler and the desert road-trip RV both get the same honest treatment and same-day urgency.",
    tags: ["Trucks", "Motorhomes", "RV"],
  },
  {
    n: "06",
    title: "Same-Day Service",
    body:
      "We're known for squeezing urgent jobs in the same day — often one day in, one day out. When the A/C quits in 110-degree heat, you don't have a week to wait, and we know it.",
    tags: ["Same-day", "Fast turnaround", "Walk-ins"],
  },
];

const COMPARE = [
  { us: "Often around half of dealership pricing", them: "Full dealership labor rates" },
  { us: "We physically show you what's wrong", them: "A printed list you have to trust" },
  { us: "Same-day, one-day-in-one-day-out", them: "Drop it off, hear back next week" },
  { us: "Foreign and domestic under one roof", them: "Brand-locked, referred elsewhere" },
  { us: "Plain-language explanations", them: "Service-writer jargon" },
];

const PROCESS = [
  {
    n: "1",
    title: "Call or roll in",
    body: `Phone ${PHONE} or stop by the shop on Indio Blvd. Tell us the symptom — we'll tell you whether it's a quick look or a full diagnosis.`,
  },
  {
    n: "2",
    title: "We diagnose and show you",
    body:
      "Our technicians find the real problem and walk you out to the car to see it. No repair gets approved you don't understand.",
  },
  {
    n: "3",
    title: "Clear, fair quote",
    body:
      "You get an honest price in plain English — usually well below what the dealership quoted — before any wrench turns.",
  },
  {
    n: "4",
    title: "Fixed, often same day",
    body:
      "We squeeze urgent work in fast. Most jobs are one day in, one day out, and you drive away with cold air and a straight answer.",
  },
];

const REVIEWS = [
  {
    quote:
      "Jeff squeezed me in the same day even though the shop was slammed. He was patient and took the time to explain everything clearly.",
    context: "Same-day repair",
  },
  {
    quote:
      "One day in, one day out. They fixed my A/C at a good price and physically showed me what was wrong before they did anything.",
    context: "A/C repair",
  },
  {
    quote:
      "The bill came out almost half the price the dealership wanted. I won't take my car anywhere else now.",
    context: "General repair",
  },
  {
    quote:
      "Honest, well-priced, and fast. They explained the whole job instead of just handing me a total. Exactly what you want from a shop.",
    context: "Repeat customer",
  },
];

const FAQ = [
  {
    q: "Do you work on both foreign and domestic vehicles?",
    a: "Yes. Martinez's is a full-service shop for foreign and domestic cars, plus trucks and motorhomes. From everyday sedans to RVs headed out across the desert, we handle the whole range.",
  },
  {
    q: "Is air conditioning really your specialty?",
    a: "It is. A/C work is what we're best known for in the Coachella Valley — diagnosing the exact fault, showing you what failed, and recharging or repairing the system at well below dealership cost. In Indio heat, a working A/C isn't a luxury.",
  },
  {
    q: "Can you fix my car the same day?",
    a: `Very often, yes. We're known for fitting urgent jobs in the same day — frequently one day in, one day out. Call ahead at ${PHONE} and we'll tell you honestly what's possible today.`,
  },
  {
    q: "Will I know the price before you start?",
    a: "Always. We diagnose first, then give you a clear quote in plain language before any work begins. Customers consistently tell us our prices land around half of what the dealership quoted.",
  },
  {
    q: "What areas do you serve?",
    a: "We're on Indio Blvd in Indio and serve drivers throughout the Coachella Valley — Indio, La Quinta, Palm Desert, Coachella, Bermuda Dunes and the surrounding desert communities.",
  },
  {
    q: "Do I need an appointment?",
    a: "You're welcome to call ahead, but we take walk-ins too. The fastest way to get a straight answer is to phone the shop and describe what your car is doing.",
  },
];

function ArrowIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6.5 3h3l1.5 5-2 1.5a13 13 0 006 6l1.5-2 5 1.5v3a2 2 0 01-2.2 2A18 18 0 014.5 5.2 2 2 0 016.5 3z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Star() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2l2.9 6.3 6.9.7-5.1 4.7 1.4 6.8L12 17.8 5.9 21.2l1.4-6.8L2.2 9.7l6.9-.7z" />
    </svg>
  );
}

function Check() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 13l4 4L19 7"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Page() {
  const [open, setOpen] = useState<number | null>(0);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: "Martinez's Auto Repair",
    description:
      "Full-service auto and air conditioning repair shop in Indio serving the Coachella Valley. Foreign and domestic cars, trucks and motorhomes.",
    telephone: PHONE,
    address: {
      "@type": "PostalAddress",
      streetAddress: "84169 Indio Blvd",
      addressLocality: "Indio",
      addressRegion: "CA",
      postalCode: "92201",
      addressCountry: "US",
    },
    areaServed: "Coachella Valley, California",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      reviewCount: "162",
    },
    knowsAbout: [
      "Auto air conditioning repair",
      "Engine repair",
      "Brake service",
      "Truck and motorhome repair",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-[color:var(--background)]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
          <a href="#top" className="flex flex-col leading-none">
            <span className="font-[family-name:var(--font-display)] text-2xl tracking-tight text-foreground">
              Martinez&apos;s
            </span>
            <span className="font-[family-name:var(--font-mono)] text-[0.62rem] uppercase tracking-[0.3em] text-accent">
              Auto Repair · Indio
            </span>
          </a>
          <nav className="hidden items-center gap-7 md:flex">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="text-sm font-medium text-muted transition-colors hover:text-foreground"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <a
            href={PHONE_HREF}
            className="group inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-on-accent transition-transform active:scale-[0.97]"
          >
            <PhoneIcon />
            <span className="hidden sm:inline">{PHONE}</span>
            <span className="sm:hidden">Call</span>
          </a>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero — Editorial Split */}
        <section className="relative overflow-hidden border-b border-border">
          <div
            className="heat pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full"
            style={{
              background: "radial-gradient(circle, var(--accent) 0%, transparent 68%)",
              opacity: 0.18,
            }}
            aria-hidden="true"
          />
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[1.55fr_1fr] md:py-28">
            <div className="rise">
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border-strong px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.66rem] uppercase tracking-[0.22em] text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Coachella Valley · Desert-tested
              </p>
              <h1 className="font-[family-name:var(--font-display)] text-[2.9rem] leading-[0.98] tracking-tight text-foreground sm:text-6xl md:text-[4.6rem]">
                Cold air, honest work, and{" "}
                <em className="text-accent">half the dealer price</em>.
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
                Martinez&apos;s Auto Repair is Indio&apos;s full-service shop for cars,
                trucks and motorhomes — built around the one thing the desert can&apos;t
                live without. We find the real problem, show you exactly what&apos;s wrong,
                and fix it fast, usually for far less than the dealership quoted.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href={PHONE_HREF}
                  className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-semibold text-on-accent transition-transform active:scale-[0.97]"
                >
                  Call {PHONE}
                  <span className="transition-transform group-hover:translate-x-1">
                    <ArrowIcon />
                  </span>
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center gap-2 rounded-full border border-border-strong px-6 py-3.5 font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  See what we fix
                </a>
              </div>
            </div>

            {/* Asymmetric trust bento */}
            <div className="grid grid-cols-2 gap-3 self-center">
              <div className="col-span-2 rounded-2xl border border-border bg-surface p-5">
                <div className="flex items-center gap-1 text-accent">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} />
                  ))}
                </div>
                <p className="mt-3 font-[family-name:var(--font-display)] text-4xl text-foreground">
                  4.8<span className="text-2xl text-muted"> / 5</span>
                </p>
                <p className="text-sm text-muted">across 160+ verified reviews</p>
              </div>
              <div className="rounded-2xl border border-border bg-surface p-5">
                <p className="font-[family-name:var(--font-mono)] text-3xl font-semibold text-accent">
                  ~50%
                </p>
                <p className="mt-1 text-xs leading-snug text-muted">
                  typical savings vs. dealer
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-surface p-5">
                <p className="font-[family-name:var(--font-mono)] text-3xl font-semibold text-accent">
                  1↔1
                </p>
                <p className="mt-1 text-xs leading-snug text-muted">
                  day in, day out on most jobs
                </p>
              </div>
              <div className="col-span-2 rounded-2xl border border-accent/40 bg-accent/10 p-5">
                <p className="text-sm font-semibold text-foreground">
                  A/C is our specialty.
                </p>
                <p className="mt-1 text-sm leading-snug text-muted">
                  In 110° heat, a cold cabin isn&apos;t optional — and it&apos;s the
                  repair we do best.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Star-rating strip */}
        <section className="border-b border-border bg-surface/40">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 py-5 text-center">
            <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-faint">
              Foreign &amp; Domestic
            </span>
            <span className="text-faint">·</span>
            <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-faint">
              Cars · Trucks · Motorhomes
            </span>
            <span className="text-faint">·</span>
            <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-faint">
              Same-Day Service
            </span>
            <span className="text-faint">·</span>
            <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-accent">
              4.8★ · 162 reviews
            </span>
          </div>
        </section>

        {/* Services — detail cards */}
        <section id="services" className="border-b border-border">
          <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
            <div className="mb-12 max-w-2xl">
              <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.25em] text-accent">
                What we fix
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl leading-tight text-foreground md:text-5xl">
                One desert shop for everything your vehicle needs.
              </h2>
            </div>
            <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((s) => (
                <article
                  key={s.n}
                  className="group bg-surface p-7 transition-colors hover:bg-surface-2"
                >
                  <span className="font-[family-name:var(--font-mono)] text-sm text-accent">
                    {s.n}
                  </span>
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl leading-snug text-foreground">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{s.body}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-border-strong px-2.5 py-1 text-xs text-faint"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Side-by-side comparison */}
        <section id="compare" className="border-b border-border bg-surface/40">
          <div className="mx-auto max-w-5xl px-5 py-20 md:py-28">
            <div className="mb-12 max-w-2xl">
              <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.25em] text-accent">
                Why drivers switch
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl leading-tight text-foreground md:text-5xl">
                Martinez&apos;s vs. the dealership.
              </h2>
            </div>
            <div className="overflow-hidden rounded-2xl border border-border">
              <div className="grid grid-cols-2 bg-surface-2">
                <div className="px-6 py-4 font-[family-name:var(--font-display)] text-xl text-accent">
                  Martinez&apos;s Auto Repair
                </div>
                <div className="border-l border-border px-6 py-4 font-[family-name:var(--font-display)] text-xl text-faint">
                  The dealership
                </div>
              </div>
              {COMPARE.map((row, i) => (
                <div key={i} className="grid grid-cols-2 border-t border-border">
                  <div className="flex items-start gap-3 bg-surface px-6 py-5">
                    <span className="mt-0.5 text-accent">
                      <Check />
                    </span>
                    <span className="text-[0.95rem] text-foreground">{row.us}</span>
                  </div>
                  <div className="border-l border-border bg-background/40 px-6 py-5 text-[0.95rem] text-faint">
                    {row.them}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process" className="border-b border-border">
          <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
            <div className="mb-12 max-w-2xl">
              <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.25em] text-accent">
                How it works
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl leading-tight text-foreground md:text-5xl">
                Four steps from breakdown to back on the road.
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-4">
              {PROCESS.map((p) => (
                <div
                  key={p.n}
                  className="relative rounded-2xl border border-border bg-surface p-6"
                >
                  <span className="font-[family-name:var(--font-display)] text-5xl text-accent/30">
                    {p.n}
                  </span>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl text-foreground">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Standards band */}
        <section className="border-b border-border bg-accent/[0.07]">
          <div className="mx-auto max-w-4xl px-5 py-20 text-center md:py-28">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.25em] text-accent">
              Our standard
            </p>
            <p className="mt-6 font-[family-name:var(--font-display)] text-3xl leading-snug text-foreground md:text-[2.6rem]">
              &ldquo;We don&apos;t fix what isn&apos;t broken, and we don&apos;t hide what
              is. You see the problem with your own eyes, you hear the price in plain
              English, and you pay a fair number — usually a lot less than the dealer
              quoted. That&apos;s the whole business.&rdquo;
            </p>
            <p className="mt-7 font-[family-name:var(--font-mono)] text-sm uppercase tracking-[0.2em] text-muted">
              — The team at Martinez&apos;s, Indio
            </p>
          </div>
        </section>

        {/* Reviews */}
        <section id="reviews" className="border-b border-border">
          <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.25em] text-accent">
                  From the Coachella Valley
                </p>
                <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl leading-tight text-foreground md:text-5xl">
                  160+ reviews. 4.8 stars. One reason.
                </h2>
              </div>
              <div className="flex items-center gap-2 text-accent">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} />
                ))}
                <span className="ml-2 font-[family-name:var(--font-mono)] text-sm text-muted">
                  4.8 / 5
                </span>
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {REVIEWS.map((r, i) => (
                <figure
                  key={i}
                  className="flex flex-col rounded-2xl border border-border bg-surface p-7"
                >
                  <div className="flex gap-1 text-accent">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} />
                    ))}
                  </div>
                  <blockquote className="mt-4 flex-1 font-[family-name:var(--font-display)] text-xl leading-snug text-foreground">
                    &ldquo;{r.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.18em] text-faint">
                    {r.context} · Verified review
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-b border-border bg-surface/40">
          <div className="mx-auto max-w-3xl px-5 py-20 md:py-28">
            <div className="mb-12 text-center">
              <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.25em] text-accent">
                Before you call
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl leading-tight text-foreground md:text-5xl">
                Questions, answered straight.
              </h2>
            </div>
            <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface">
              {FAQ.map((item, i) => {
                const isOpen = open === i;
                return (
                  <div key={i}>
                    <button
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-surface-2"
                    >
                      <span className="font-[family-name:var(--font-body)] text-lg font-semibold text-foreground">
                        {item.q}
                      </span>
                      <span
                        className={`shrink-0 text-accent transition-transform duration-300 ${
                          isOpen ? "rotate-45" : ""
                        }`}
                        aria-hidden="true"
                      >
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                          <path
                            d="M12 5v14M5 12h14"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                    </button>
                    <div
                      className="grid transition-all duration-300 ease-out"
                      style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                    >
                      <div className="overflow-hidden">
                        <p className="px-6 pb-6 text-[0.95rem] leading-relaxed text-muted">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact / Visit */}
        <section id="visit" className="border-b border-border">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2 md:py-28">
            <div>
              <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.25em] text-accent">
                Visit the shop
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl leading-tight text-foreground md:text-5xl">
                Cold air is one call away.
              </h2>
              <a
                href={PHONE_HREF}
                className="group mt-8 flex items-center justify-between rounded-2xl border border-accent/40 bg-accent/10 px-6 py-6 transition-colors hover:bg-accent/20"
              >
                <div>
                  <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-accent">
                    Call now
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-display)] text-3xl text-foreground">
                    {PHONE}
                  </p>
                </div>
                <span className="text-accent transition-transform group-hover:translate-x-1">
                  <ArrowIcon />
                </span>
              </a>
              <dl className="mt-8 space-y-5 text-sm">
                <div>
                  <dt className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-faint">
                    Address
                  </dt>
                  <dd className="mt-1 text-foreground">{ADDRESS}</dd>
                </div>
                <div>
                  <dt className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-faint">
                    Service area
                  </dt>
                  <dd className="mt-1 text-foreground">
                    Indio, La Quinta, Palm Desert, Coachella, Bermuda Dunes &amp; the
                    Coachella Valley
                  </dd>
                </div>
                <div>
                  <dt className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-faint">
                    Hours
                  </dt>
                  <dd className="mt-1 text-foreground">
                    Walk-ins welcome — call ahead to confirm today&apos;s hours.
                  </dd>
                </div>
              </dl>
            </div>
            <div className="overflow-hidden rounded-2xl border border-border">
              <iframe
                title="Map to Martinez's Auto Repair, Indio"
                src={MAP_SRC}
                className="h-full min-h-[20rem] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-surface/40">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-12 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-[family-name:var(--font-display)] text-2xl text-foreground">
              Martinez&apos;s Auto Repair
            </p>
            <p className="mt-1 text-sm text-muted">
              {ADDRESS} · {PHONE}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://www.yelp.com/biz/martinezs-auto-repair-indio"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-muted transition-colors hover:text-accent"
            >
              Yelp
            </a>
            <a
              href="https://reviews.birdeye.com/martinezs-auto-repair-156040592823731"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-muted transition-colors hover:text-accent"
            >
              Reviews
            </a>
            <a
              href={PHONE_HREF}
              className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-on-accent"
            >
              Call the shop
            </a>
          </div>
        </div>
        <div className="border-t border-border">
          <div className="mx-auto max-w-6xl px-5 py-5">
            <p className="text-xs text-faint">
              © {new Date().getFullYear()} Martinez&apos;s Auto Repair, Indio CA. Serving
              the Coachella Valley with honest auto and A/C repair.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
