// The three parts every step shares, in the figures' colours: constraint (ink), curve (blue), tangent (orange).
import type { Triad } from "../content/screens";

const ROWS: { key: keyof Triad; label: string }[] = [
  { key: "constraint", label: "Constraint" },
  { key: "curve", label: "Curve" },
  { key: "tangent", label: "Tangent" },
];

function Glyph({ part }: { part: keyof Triad }) {
  return (
    <svg className={`triad__glyph triad__glyph--${part}`} viewBox="0 0 28 28" aria-hidden="true" focusable="false">
      {part === "constraint" && <circle cx="14" cy="14" r="6.5" fill="none" strokeWidth="4" />}
      {part === "curve" && <path d="M3 8 Q14 30 25 8" fill="none" strokeWidth="3.5" strokeLinecap="round" />}
      {part === "tangent" && <path d="M4 22 L24 6" fill="none" strokeWidth="4" strokeLinecap="round" />}
    </svg>
  );
}

export function TriadCard({ triad }: { triad: Triad }) {
  return (
    <dl className="triad">
      {ROWS.map(({ key, label }) => (
        <div key={key} className={`triad__row triad__row--${key}`}>
          <dt>
            <Glyph part={key} />
            <span className="triad__label">{label}</span>
          </dt>
          <dd>{triad[key]}</dd>
        </div>
      ))}
    </dl>
  );
}
