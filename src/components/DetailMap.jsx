import { teas } from "../data/teas.js";
import { DETAIL, DISTRICT_LABELS, RIDGES, projectDetail, ridgePath } from "../data/geo.js";
import { useActiveTea } from "../context/ActiveTeaContext.jsx";

export default function DetailMap() {
  const { activeId, setActiveId } = useActiveTea();
  const [kx, ky] = projectDetail(88.15, 27.5);

  function goTo(id) {
    document.getElementById(`tea-${id}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return (
    <svg
      viewBox={`0 0 ${DETAIL.w} ${DETAIL.h}`}
      role="img"
      aria-label="Stylized map of Nepal's eastern tea-growing hills showing six garden locations"
      onMouseLeave={() => setActiveId(null)}
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--surface-2)" />
          <stop offset="1" stopColor="var(--surface)" />
        </linearGradient>
      </defs>
      <rect width={DETAIL.w} height={DETAIL.h} fill="url(#sky)" />

      {RIDGES.map((r, i) => (
        <path key={i} d={ridgePath(r.y, r.amp, r.seed, DETAIL.w, 22)} fill={r.fill} opacity={r.op} />
      ))}

      <path
        d={`M ${kx - 16} ${ky + 16} L ${kx} ${ky - 20} L ${kx + 16} ${ky + 16} Z`}
        fill="none"
        stroke="var(--clay)"
        strokeWidth="1.6"
        opacity="0.8"
      />
      <text x={kx} y={ky + 32} textAnchor="middle" className="mono" fontSize="10" fill="var(--ink-faint)">
        Kanchenjunga 8,586m
      </text>

      {DISTRICT_LABELS.map((l) => {
        const [x, y] = projectDetail(l.lon, l.lat);
        return (
          <text key={l.t} x={x} y={y} textAnchor="middle" className="mono" fontSize="11" letterSpacing="1.5" fill="var(--ink-faint)">
            {l.t}
          </text>
        );
      })}

      {teas.map((tea) => {
        const [x, y] = projectDetail(tea.lon, tea.lat);
        const active = activeId === tea.id;
        return (
          <g
            key={tea.id}
            className={`pin${active ? " active" : ""}`}
            tabIndex={0}
            role="button"
            aria-label={`${tea.name}, ${tea.district}`}
            onMouseEnter={() => setActiveId(tea.id)}
            onFocus={() => setActiveId(tea.id)}
            onClick={() => goTo(tea.id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                goTo(tea.id);
              }
            }}
          >
            <circle className="ring" cx={x} cy={y} r={7} />
            <circle className="core" cx={x} cy={y} r={5} />
            <text x={x + 10} y={y - 8}>
              {tea.id}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
