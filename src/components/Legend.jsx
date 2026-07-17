import { teas } from "../data/teas.js";
import { useActiveTea } from "../context/ActiveTeaContext.jsx";

export default function Legend() {
  const { activeId, setActiveId } = useActiveTea();

  return (
    <ul className="legend">
      {teas.map((t) => (
        <li key={t.id}>
          <button
            className={activeId === t.id ? "active" : ""}
            onMouseEnter={() => setActiveId(t.id)}
            onMouseLeave={() => setActiveId(null)}
            onClick={() => document.getElementById(`tea-${t.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" })}
          >
            <span className="swatch" />
            <span>
              <span className="t">
                {t.id}. {t.name}
              </span>
              <br />
              <span className="d">{t.district}</span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
