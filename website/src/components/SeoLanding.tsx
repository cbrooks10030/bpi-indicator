import { pricingUrl, siteConfig } from "@/config";
import { ChartMockup } from "./ChartMockup";
import { Footer } from "./Footer";
import { Header } from "./Header";

const summary = [
  ["Non-repainting", "Stages, swings and CISD levels lock in on candle close."],
  ["HTF candles on your chart", "Higher-timeframe candles drawn beside price, labelled C1–C4."],
  ["Ticker-aware alerts", "Each alert names the symbol and timeframe that triggered it."],
  ["Any TradingView plan", "Works on the free plan; updates are included."],
];

const stages = [
  {
    tag: "C1",
    title: "The reference candle",
    body: "A completed higher-timeframe candle whose high and low mark where obvious resting orders sit. Those two extremes are the liquidity the next candle is likely to test.",
  },
  {
    tag: "C2",
    title: "The raid and the rejection",
    body: "The next candle trades beyond one side of C1, triggering the stops and breakout orders parked there, then fails to hold and closes back inside C1's range. The failure is the information: one side of the market was just used up.",
  },
  {
    tag: "C3",
    title: "The expansion",
    body: "With fuel taken from one side, price is free to travel the other way. C3 is the candle that delivers the move away from the raided extreme, often toward the opposite end of C1.",
  },
  {
    tag: "C4",
    title: "Follow-through or exhaustion",
    body: "C4 either extends the expansion into the next pool of liquidity or shows the move running out of energy — the point where the cycle can reset and a new C1 begins.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: siteConfig.productName,
  applicationCategory: "FinanceApplication",
  operatingSystem: "TradingView (web, desktop, mobile)",
  url: siteConfig.domains.seo,
  publisher: { "@type": "Organization", name: siteConfig.brand, url: siteConfig.domains.main },
  offers: siteConfig.pricing.map((p) => ({
    "@type": "Offer",
    name: `${p.name} subscription`,
    price: p.price,
    priceCurrency: "USD",
    url: pricingUrl,
  })),
};

export function SeoLanding() {
  return (
    <>
      <Header variant="seo" />
      <main id="main">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

        <section className="hero-glow">
          <div className="container-x grid items-center gap-12 pt-14 pb-8 sm:py-20 lg:grid-cols-[1.05fr_1fr]">
            <div>
              <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
                BPI Fractal Indicator: the <span className="text-accent">fractal model indicator</span> for TradingView
              </h1>
              <p className="mt-5 max-w-xl text-lg text-muted">
                An ICT indicator that maps the Fractal Model onto any chart — higher-timeframe candles, C1–C4 stages and
                CISD confirmation — so smart money concepts on TradingView take seconds to read instead of minutes.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={pricingUrl} className="btn btn-primary px-6 py-3.5 text-base">See plans &amp; pricing</a>
                <a href="#fractal-model" className="btn btn-ghost px-6 py-3.5 text-base">What is the Fractal Model?</a>
              </div>
            </div>
            <ChartMockup />
          </div>
        </section>

        <section aria-labelledby="summary-title" className="py-16">
          <div className="container-x">
            <h2 id="summary-title" className="text-2xl font-extrabold tracking-tight sm:text-3xl">What the indicator does</h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {summary.map(([title, body]) => (
                <li key={title} className="rounded-2xl border border-line bg-surface p-5">
                  <h3 className="font-bold">{title}</h3>
                  <p className="mt-2 text-sm text-muted">{body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="fractal-model" aria-labelledby="explainer-title" className="scroll-mt-16 border-y border-line bg-surface/50 py-20">
          <div className="container-x max-w-3xl">
            <h2 id="explainer-title" className="text-3xl font-extrabold tracking-tight sm:text-4xl">The Fractal Model, explained</h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted">
              <p>
                Price is built from the same pattern repeated at different sizes. The swing that forms a daily candle is
                made of smaller swings on the hourly chart, which are made of smaller swings again on the five-minute
                chart. The Fractal Model uses that self-similarity on purpose: a <strong className="text-text">higher
                timeframe</strong> supplies the context, and a <strong className="text-text">lower timeframe</strong>{" "}
                supplies the timing.
              </p>
              <p>
                Rather than asking &ldquo;where is price going?&rdquo; on a single chart, a fractal-model trader asks two
                narrower questions. What is the current higher-timeframe candle most likely to do next? And is the lower
                timeframe already showing it?
              </p>
            </div>

            <h3 className="mt-12 text-2xl font-bold">A four-candle sequence</h3>
            <p className="mt-3 text-muted">
              The model reads consecutive higher-timeframe candles as stages of one story about liquidity:
            </p>
            <ol className="mt-6 space-y-4">
              {stages.map((s) => (
                <li key={s.tag} className="flex gap-4 rounded-2xl border border-line bg-surface p-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent-strong font-extrabold text-white">
                    {s.tag}
                  </span>
                  <div>
                    <h4 className="font-bold">{s.title}</h4>
                    <p className="mt-1 text-muted">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <h3 className="mt-12 text-2xl font-bold">Confirmation happens on the lower timeframe</h3>
            <div className="mt-3 space-y-5 text-lg leading-relaxed text-muted">
              <p>
                A raid on C1 is only a hypothesis until the lower timeframe agrees. The cue most traders look for is a{" "}
                <strong className="text-text">change in state of delivery (CISD)</strong>: after the sweep, price closes
                back through the opening price of the run of candles that produced it. That close is the moment order flow
                visibly flips from one side to the other — the lower-timeframe echo of C2 closing back inside its range.
              </p>
              <p>
                Time matters too. Higher-timeframe candles open on a fixed clock, so the windows where a new candle is
                forming are where the sequence most often begins. The ATM model applies the same reasoning inside a
                narrow window of the New York morning session.
              </p>
            </div>

            <h3 className="mt-12 text-2xl font-bold">Where the BPI Fractal Indicator fits</h3>
            <p className="mt-3 text-lg leading-relaxed text-muted">
              Applying the model by hand means tracking several timeframes, marking extremes and watching for the
              confirming close — while price is moving. The indicator does that bookkeeping: it draws the
              higher-timeframe candles next to your chart, labels each stage, marks swept liquidity and the CISD level,
              and can alert you when a stage completes. Reading the context and deciding whether to act is still your job.
            </p>
            <p className="mt-6 text-sm text-muted">
              The Fractal Model, ICT and smart money concepts are community trading frameworks. {siteConfig.brand} is an
              independent publisher and is not affiliated with any educator or with TradingView, Inc.
            </p>
          </div>
        </section>

        <section aria-labelledby="cta-title" className="py-20">
          <div className="container-x">
            <div className="rounded-2xl border border-line bg-gradient-to-br from-surface-2 to-surface p-8 text-center sm:p-12">
              <h2 id="cta-title" className="text-3xl font-extrabold tracking-tight">Put the Fractal Model on your chart</h2>
              <p className="mx-auto mt-3 max-w-xl text-muted">
                Plans start at $39/month, or save up to $153 with yearly billing. Works on every TradingView plan.
              </p>
              <a href={pricingUrl} className="btn btn-primary mt-8 px-8 py-3.5 text-base">
                View pricing on {new URL(siteConfig.domains.main).hostname}
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer variant="seo" />
    </>
  );
}
