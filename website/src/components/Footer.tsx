import { siteConfig } from "@/config";

export function Footer({ variant }: { variant: "main" | "seo" }) {
  const main = siteConfig.domains.main;
  const legalBase = variant === "main" ? "" : main;
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-surface/60">
      <div className="container-x grid gap-8 py-12 md:grid-cols-3">
        <div>
          <p className="font-extrabold">{siteConfig.brand}</p>
          <p className="mt-2 text-sm text-muted">The {siteConfig.productName} for TradingView.</p>
          <p className="mt-4 text-sm text-muted">
            Support: <a className="underline hover:text-text" href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a>
          </p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-2 text-sm">
          {variant === "main" ? (
            <a className="text-muted hover:text-text" href={siteConfig.domains.seo}>What is the Fractal Model?</a>
          ) : (
            <a className="text-muted hover:text-text" href={main}>BPI Trades home</a>
          )}
          <a className="text-muted hover:text-text" href={`${main}/#pricing`}>Pricing</a>
          <a className="text-muted hover:text-text" href={`${legalBase}/terms`}>Terms</a>
          <a className="text-muted hover:text-text" href={`${legalBase}/privacy`}>Privacy</a>
        </nav>
        <ul aria-label="Social" className="grid grid-cols-2 gap-2 text-sm">
          {Object.entries(siteConfig.social).map(([key, s]) => (
            <li key={key}>
              <a className="text-muted hover:text-text" href={s.url} rel="noopener noreferrer" target="_blank">
                {s.label} <span className="sr-only">({s.handle})</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="font-semibold text-text/90">Educational tool only. Not financial advice. Trading involves risk.</p>
          <p>© {year} {siteConfig.brand}. TradingView is a trademark of TradingView, Inc.</p>
        </div>
      </div>
    </footer>
  );
}
