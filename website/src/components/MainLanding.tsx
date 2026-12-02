import { siteConfig } from "@/config";
import knowledge from "@/content/faq-knowledge.json";
import { testimonials } from "@/content/testimonials";
import { AskFaq } from "./AskFaq";
import { ChartMockup } from "./ChartMockup";
import { EmailCapture } from "./EmailCapture";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { IconBell, IconCheck, IconLayers, IconLock, IconRefresh } from "./Icons";

const features = [
  {
    icon: IconLock,
    title: "Non-repainting structure",
    body: "Swings, C1–C4 stages and CISD levels are confirmed on candle close and stay exactly where they printed — what you review is what you saw live.",
  },
  {
    icon: IconBell,
    title: "Customizable alerts",
    body: "Pick the events you care about. Every alert names the ticker and timeframe, so you know which chart fired without opening TradingView.",
  },
  {
    icon: IconLayers,
    title: "Works on every TradingView plan",
    body: "Runs on Free, Essential, Plus and Premium alike. No paid TradingView upgrade required to use the indicator.",
  },
  {
    icon: IconRefresh,
    title: "Free updates & new features",
    body: "Every improvement ships to your account automatically for as long as your subscription is active.",
  },
];

const planPerks = [
  "Full BPI Fractal Indicator access",
  "Customizable, ticker-aware alerts",
  "Works on the free TradingView plan",
  "All future updates included",
];

function Hero() {
  return (
    <section className="hero-glow">
      <div className="container-x grid items-center gap-12 pt-14 pb-8 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:py-28">
        <div>
          <p className="inline-flex rounded-full border border-line bg-surface px-3 py-1 text-xs font-semibold text-muted">
            ICT · Smart Money Concepts · TradingView
          </p>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            See the Fractal Model <span className="text-accent">before the move.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted">
            Professional TradingView indicator built for the Fractal Model &amp; ATM model.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#pricing" className="btn btn-primary px-6 py-3.5 text-base">View pricing</a>
            <a href={siteConfig.domains.seo} className="btn btn-ghost px-6 py-3.5 text-base">Learn the Fractal Model</a>
          </div>
          <p className="mt-4 text-sm text-muted">From $26.25/mo billed yearly · Cancel any time</p>
        </div>
        <ChartMockup />
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="scroll-mt-16 py-20">
      <div className="container-x">
        <h2 id="features-title" className="text-3xl font-extrabold tracking-tight sm:text-4xl">Built for how you already trade</h2>
        <p className="mt-3 max-w-2xl text-muted">Less chart-flipping, fewer missed setups. The indicator handles the bookkeeping; the decisions stay yours.</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {features.map(({ icon: Icon, title, body }) => (
            <article key={title} className="rounded-2xl border border-line bg-surface p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-strong/15 text-accent">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-lg font-bold">{title}</h3>
              <p className="mt-2 text-muted">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  // TODO: replace placeholder testimonials (src/content/testimonials.ts) with real ones, then remove the badge.
  return (
    <section aria-labelledby="proof-title" className="border-y border-line bg-surface/50 py-20">
      <div className="container-x">
        <div className="flex flex-wrap items-center gap-3">
          <h2 id="proof-title" className="text-3xl font-extrabold tracking-tight sm:text-4xl">What traders say</h2>
          <span className="rounded-full border border-amber-400/40 bg-amber-400/10 px-2.5 py-0.5 text-xs font-semibold text-amber-200">
            Placeholder testimonials
          </span>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <figure key={i} className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-6">
              <blockquote className="text-text/90">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-6 text-sm">
                <span className="font-semibold">{t.name}</span>
                <span className="text-muted"> · {t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="scroll-mt-16 py-20">
      <div className="container-x">
        <h2 id="pricing-title" className="text-center text-3xl font-extrabold tracking-tight sm:text-4xl">Simple pricing</h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-muted">Same indicator on every plan. Pay less by committing longer.</p>
        <div className="mt-12 grid items-stretch gap-6 md:grid-cols-3">
          {siteConfig.pricing.map((plan) => {
            const months = plan.period === "month" ? 1 : plan.period === "quarter" ? 3 : 12;
            return (
              <article
                key={plan.id}
                className={`relative flex flex-col rounded-2xl border p-7 ${
                  plan.highlight ? "border-accent bg-surface-2 shadow-xl shadow-blue-950/50" : "border-line bg-surface"
                }`}
              >
                {plan.badge && (
                  <span
                    className={`absolute -top-3 left-7 rounded-full px-3 py-1 text-xs font-bold ${
                      plan.highlight ? "bg-accent-strong text-white" : "bg-emerald-400/15 text-emerald-300 ring-1 ring-emerald-400/40"
                    }`}
                  >
                    {plan.badge}
                  </span>
                )}
                <h3 className="text-lg font-bold">{plan.name}</h3>
                <p className="mt-4 flex items-baseline gap-1">
                  <span className="text-5xl font-extrabold tracking-tight">${plan.price}</span>
                  <span className="text-muted">/{plan.period}</span>
                </p>
                <p className="mt-1 text-sm text-muted">
                  {plan.note}
                  {months > 1 && ` · ≈ $${(plan.price / months).toFixed(2).replace(/\.00$/, "")}/mo`}
                </p>
                <ul className="mt-6 space-y-3 text-sm">
                  {planPerks.map((perk) => (
                    <li key={perk} className="flex gap-2">
                      <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={siteConfig.checkout[plan.id]}
                  rel="noopener"
                  className={`btn mt-8 w-full ${plan.highlight ? "btn-primary" : "btn-ghost"}`}
                >
                  Choose {plan.name}
                </a>
              </article>
            );
          })}
        </div>
        <p className="mt-6 text-center text-xs text-muted">Prices in USD. Cancel any time from your billing portal.</p>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-16 border-t border-line bg-surface/50 py-20">
      <div className="container-x">
        <h2 id="faq-title" className="text-3xl font-extrabold tracking-tight sm:text-4xl">Frequently asked questions</h2>
        <p className="mt-3 text-muted">Can&apos;t find your answer? Ask the assistant or email {siteConfig.supportEmail}.</p>
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div className="divide-y divide-line rounded-2xl border border-line bg-surface">
            {knowledge.faqs.map((f) => (
              <details key={f.q} className="group p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                  {f.q}
                  <span aria-hidden className="text-xl leading-none text-muted transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-muted">{f.a}</p>
              </details>
            ))}
          </div>
          <div className="lg:sticky lg:top-24">
            <AskFaq supportEmail={siteConfig.supportEmail} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function MainLanding() {
  return (
    <>
      <Header variant="main" />
      <main id="main">
        <Hero />
        <Features />
        <Testimonials />
        <Pricing />
        <Faq />
        <EmailCapture />
      </main>
      <Footer variant="main" />
    </>
  );
}
