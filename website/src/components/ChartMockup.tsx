// TODO: replace this illustrative placeholder with real indicator screenshots when supplied.

type Candle = { o: number; h: number; l: number; c: number };

const CLOSES = [
  152, 155, 158, 154, 160, 163, 159, 156, 161, 158, 153, 149, 151, 147, // C1 range
  144, 141, 139, 142, 140, 146, // C2 sweep of the range low
  149, 147, 153, 156, 154, // CISD / reversal
  158, 162, 160, 166, 169, 167, 172, 175, 173, 178, 181, 179, 184, 186, 185, // C3 expansion
];
const WICKS = [1.2, 2, 0.8, 1.6, 2.4, 1, 1.8, 0.6, 1.4, 2.2];

const LTF: Candle[] = CLOSES.map((c, i) => {
  const o = i === 0 ? 150 : CLOSES[i - 1];
  const w = WICKS[i % WICKS.length];
  return { o, c, h: Math.max(o, c) + w, l: i === 16 ? 136.5 : Math.min(o, c) - w };
});

const HTF: (Candle & { tag: string })[] = [
  { o: 150, h: 165.4, l: 145.4, c: 147, tag: "C1" },
  { o: 147, h: 153, l: 136.5, c: 151, tag: "C2" },
  { o: 151, h: 178.5, l: 149, c: 176, tag: "C3" },
  { o: 176, h: 188, l: 173, c: 185, tag: "C4" },
];

const W = 800;
const H = 450;
const y = (p: number) => 410 - (p - 125) * (370 / 70);
const lx = (i: number) => 30 + i * 13.2;
const hx = (i: number) => 612 + i * 46;

const c1High = Math.max(...LTF.slice(0, 14).map((k) => k.h));
const c1Low = Math.min(...LTF.slice(0, 14).map((k) => k.l));
const CISD = 149;

function CandleShape({ k, x, width, delay }: { k: Candle; x: number; width: number; delay: number }) {
  const bull = k.c >= k.o;
  const top = y(Math.max(k.o, k.c));
  const bodyH = Math.max(1.5, Math.abs(y(k.o) - y(k.c)));
  return (
    <g className="chart-candle" style={{ animationDelay: `${delay}ms` }}>
      <line x1={x} x2={x} y1={y(k.h)} y2={y(k.l)} stroke={bull ? "#60a5fa" : "#94a3b8"} strokeWidth={1.2} />
      <rect
        x={x - width / 2}
        y={top}
        width={width}
        height={bodyH}
        rx={1}
        fill={bull ? "#3b82f6" : "#1e293b"}
        stroke={bull ? "#3b82f6" : "#94a3b8"}
        strokeWidth={1}
      />
    </g>
  );
}

function Level({ price, x1, label, delay, below = false }: { price: number; x1: number; label: string; delay: number; below?: boolean }) {
  return (
    <g className="chart-fade" style={{ animationDelay: `${delay}ms` }}>
      <line x1={x1} x2={588} y1={y(price)} y2={y(price)} stroke="#64748b" strokeWidth={1} strokeDasharray="3 4" />
      <text x={584} y={y(price) + (below ? 17 : -6)} textAnchor="end" fontSize={15} fill="#94a3b8" fontWeight={700}>
        {label}
      </text>
    </g>
  );
}

export function ChartMockup() {
  return (
    <figure className="relative overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-blue-950/40">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5 text-xs text-muted">
        <span className="font-semibold text-text">NQ1! · 5m</span>
        <span>BPI Fractal Indicator</span>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="block h-auto w-full"
        role="img"
        aria-label="Illustration of the BPI Fractal Indicator on a price chart: a range sweep labelled C2, a CISD confirmation level and an expansion labelled C3, with higher-timeframe candles drawn on the right."
      >
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line key={i} x1={0} x2={W} y1={40 + i * 74} y2={40 + i * 74} stroke="#141d2e" strokeWidth={1} />
        ))}

        {/* C2 manipulation zone */}
        <rect
          className="chart-fade"
          style={{ animationDelay: "900ms" }}
          x={lx(14) - 7}
          y={y(c1Low + 1)}
          width={lx(24) - lx(14) + 14}
          height={y(136) - y(c1Low + 1)}
          fill="#3b82f6"
          fillOpacity={0.12}
          stroke="#3b82f6"
          strokeOpacity={0.35}
          rx={3}
        />

        <Level price={c1High} x1={lx(5)} label="BSL" delay={300} />
        <Level price={c1Low} x1={lx(13)} label="SSL" delay={300} below />
        <g className="chart-fade" style={{ animationDelay: "1300ms" }}>
          <line x1={lx(18)} x2={588} y1={y(CISD)} y2={y(CISD)} stroke="#38bdf8" strokeWidth={1.2} strokeDasharray="2 4" />
          <text x={584} y={y(CISD) - 6} textAnchor="end" fontSize={15} fill="#7dd3fc" fontWeight={700}>
            CISD
          </text>
        </g>

        {LTF.map((k, i) => (
          <CandleShape key={i} k={k} x={lx(i)} width={8} delay={i * 35} />
        ))}

        <g className="chart-fade" style={{ animationDelay: "1000ms" }} fontWeight={800} fontSize={18} fill="#e6ebf3">
          <text x={lx(19)} y={y(134)} textAnchor="middle">C2</text>
          <text x={lx(33)} y={y(189)} textAnchor="middle">C3</text>
        </g>

        {/* Higher-timeframe candle strip */}
        <rect x={598} y={22} width={194} height={410} rx={8} fill="#0a101c" stroke="#1f2a3f" />
        <text x={695} y={48} textAnchor="middle" fontSize={15} fill="#94a3b8" fontWeight={700}>
          HTF · 1H
        </text>
        <line x1={hx(0)} x2={hx(3) + 14} y1={y(145.4)} y2={y(145.4)} stroke="#64748b" strokeDasharray="3 4" />
        {HTF.map((k, i) => (
          <g key={k.tag}>
            <CandleShape k={k} x={hx(i)} width={24} delay={1500 + i * 150} />
            <text
              className="chart-fade"
              style={{ animationDelay: `${1600 + i * 150}ms` }}
              x={hx(i)}
              y={y(k.l) + 22}
              textAnchor="middle"
              fontSize={16}
              fontWeight={800}
              fill="#e6ebf3"
            >
              {k.tag}
            </text>
          </g>
        ))}
      </svg>
      <figcaption className="sr-only">Illustrative chart mockup — not a live chart.</figcaption>
    </figure>
  );
}
