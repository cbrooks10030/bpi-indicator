import { siteConfig, pricingUrl } from "@/config";

export function Header({ variant }: { variant: "main" | "seo" }) {
  const isMain = variant === "main";
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-ink/85 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <a href={isMain ? "/" : siteConfig.domains.main} className="flex items-center gap-2 font-extrabold tracking-tight">
          <span aria-hidden className="grid h-8 w-8 place-items-center rounded-lg bg-accent-strong text-sm text-white">
            BPI
          </span>
          <span>{isMain ? siteConfig.brand : siteConfig.productName}</span>
        </a>
        <nav aria-label="Primary" className="flex items-center gap-1 text-sm">
          {isMain ? (
            <>
              <a href="#features" className="hidden rounded-md px-3 py-2 text-muted hover:text-text sm:inline-block">Features</a>
              <a href="#pricing" className="hidden rounded-md px-3 py-2 text-muted hover:text-text sm:inline-block">Pricing</a>
              <a href="#faq" className="hidden rounded-md px-3 py-2 text-muted hover:text-text sm:inline-block">FAQ</a>
              <a href="#pricing" className="btn btn-primary ml-2 px-4 py-2 text-sm">Get the indicator</a>
            </>
          ) : (
            <>
              <a href="#fractal-model" className="hidden rounded-md px-3 py-2 text-muted hover:text-text sm:inline-block">The Fractal Model</a>
              <a href={pricingUrl} className="btn btn-primary ml-2 px-4 py-2 text-sm">See pricing</a>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
