import { useEffect, useRef } from "react";
import { useActiveTea } from "../context/ActiveTeaContext.jsx";
import { useCart } from "../context/CartContext.jsx";
import { trackEvent } from "../lib/analytics.js";

export default function TeaCard({ tea }) {
  const { activeId, setActiveId } = useActiveTea();
  const { add } = useCart();
  const active = activeId === tea.id;
  const ref = useRef(null);
  const seen = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !seen.current) {
          seen.current = true;
          trackEvent("view", { tea_id: tea.id, tea_name: tea.name });
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [tea.id, tea.name]);

  return (
    <article
      id={`tea-${tea.id}`}
      ref={ref}
      className={`tea-card${active ? " active" : ""}`}
      tabIndex={0}
      onMouseEnter={() => setActiveId(tea.id)}
      onMouseLeave={() => setActiveId(null)}
      onFocus={() => setActiveId(tea.id)}
    >
      <div className="facts">
        <div className="idx">{String(tea.id).padStart(2, "0")}</div>
        <div className="fact">
          <span className="k">Garden</span>
          <span className="v">{tea.garden}</span>
        </div>
        <div className="fact">
          <span className="k">District</span>
          <span className="v">{tea.district}</span>
        </div>
        <div className="fact">
          <span className="k">Elevation</span>
          <span className="v">{tea.elevation}</span>
        </div>
        <div className="fact">
          <span className="k">Harvest</span>
          <span className="v">{tea.harvest}</span>
        </div>
      </div>
      <div className="body">
        <h3>{tea.name}</h3>
        {tea.alt && <div className="alt">{tea.alt}</div>}
        <p className="story">{tea.story}</p>
        <div className="tasting">
          <span className="k">Tasting notes</span>
          {tea.tasting}
        </div>
        <div className="buy-row">
          {tea.buy.map((b) => (
            <button key={b.url} className="buy" onClick={() => add(tea, b)}>
              Add to queue — {b.label}
            </button>
          ))}
        </div>
        <p className="buy-hint">Queued items hand off to the seller's own store to complete the purchase — nothing is charged here.</p>
      </div>
    </article>
  );
}
