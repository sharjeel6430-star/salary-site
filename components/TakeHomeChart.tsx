"use client";

import { useMemo, useRef, useState } from "react";
import { calculate, gbp, pct, TaxInput } from "@/lib/tax";
import { chartSeries, chartTop, compactGbp, niceTicks, viewDivisor, VIEWS, View } from "@/lib/panel";

const W = 640;
const H = 280;
const M = { l: 60, r: 14, t: 14, b: 30 };
const PW = W - M.l - M.r;
const PH = H - M.t - M.b;

export default function TakeHomeChart({
  input,
  gross,
  view,
}: {
  input: Omit<TaxInput, "gross">;
  gross: number;
  view: View;
}) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [hover, setHover] = useState<number | null>(null);

  const top = chartTop(gross);
  const div = viewDivisor(view, input.hoursPerWeek ?? 37.5);
  const yMax = top / div;
  const unit = VIEWS.find((v) => v.key === view)?.unit ?? "year";

  const series = useMemo(
    () => chartSeries(input, top),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [input.region, input.pensionPercent, input.pensionType, input.studentPlan, input.postgraduate, input.noNI, input.hoursPerWeek, input.year, top]
  );

  const x = (g: number) => M.l + (g / top) * PW;
  const y = (v: number) => M.t + PH - (v / yMax) * PH;

  const takeLine = series.map((p) => `${x(p.gross).toFixed(1)},${y(p.takeHome / div).toFixed(1)}`);
  const baseY = (M.t + PH).toFixed(1);
  const takeArea = `M${x(0).toFixed(1)},${baseY} L${takeLine.join(" L")} L${x(top).toFixed(1)},${baseY} Z`;
  // Everything between the take-home line and the gross line is what is deducted.
  const grossEdge = series.map((p) => `${x(p.gross).toFixed(1)},${y(p.gross / div).toFixed(1)}`);
  const dedArea = `M${grossEdge.join(" L")} L${[...takeLine].reverse().join(" L")} Z`;

  const active = hover ?? gross;
  const r = useMemo(
    () => calculate({ ...input, gross: active }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [active, input.region, input.pensionPercent, input.pensionType, input.studentPlan, input.postgraduate, input.noNI, input.hoursPerWeek, input.year]
  );

  const xTicks = niceTicks(top, 5);
  const yTicks = niceTicks(yMax, 4);

  function onMove(e: React.PointerEvent<SVGSVGElement>) {
    const el = svgRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * W;
    const frac = Math.min(1, Math.max(0, (px - M.l) / PW));
    setHover(Math.round((frac * top) / 100) * 100);
  }

  const ax = x(active);
  const ay = y(r.takeHome / div);

  return (
    <figure className="chart">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`Chart of take-home pay per ${unit} for gross salaries from £0 to ${gbp(top, 0)}`}
        onPointerMove={onMove}
        onPointerLeave={() => setHover(null)}
      >
        {yTicks.map((t) => (
          <g key={`y${t}`}>
            <line className="chart-grid" x1={M.l} x2={W - M.r} y1={y(t)} y2={y(t)} />
            <text className="chart-axis" x={M.l - 8} y={y(t) + 4} textAnchor="end">
              {compactGbp(t)}
            </text>
          </g>
        ))}
        {xTicks.map((t) => (
          <text key={`x${t}`} className="chart-axis" x={x(t)} y={H - 8} textAnchor="middle">
            {compactGbp(t)}
          </text>
        ))}
        <path className="chart-ded" d={dedArea} />
        <path className="chart-take" d={takeArea} />
        {gross > 0 && (
          <g>
            <line className="chart-marker" x1={ax} x2={ax} y1={M.t} y2={M.t + PH} />
            <circle className="chart-dot" cx={ax} cy={ay} r={5} />
          </g>
        )}
      </svg>
      <div className="chart-legend">
        <span>
          <i className="dot seg-take" /> Take-home
        </span>
        <span>
          <i className="dot seg-tax" /> Tax, National Insurance and other deductions
        </span>
      </div>
      <figcaption className="chart-readout" aria-live="polite">
        {active > 0 ? (
          <>
            At <strong>{gbp(active, 0)}</strong> a year you take home <strong>{gbp(r.takeHome / div)}</strong> a {unit} —{" "}
            <strong>{pct(r.gross > 0 ? r.takeHome / r.gross : 0)}</strong> of your gross pay.
          </>
        ) : (
          <>Enter a salary to see how your take-home pay changes as your salary rises.</>
        )}
        <span className="muted"> {hover === null ? "Move over the chart to try other salaries." : ""}</span>
      </figcaption>
    </figure>
  );
}
