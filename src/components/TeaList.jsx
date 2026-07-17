import { teas } from "../data/teas.js";
import TeaCard from "./TeaCard.jsx";

export default function TeaList() {
  return (
    <section id="teas">
      <div className="wrap">
        <div className="section-head">
          <h2>The teas</h2>
          <p>
            Each entry is a real, currently-producing garden or cooperative rather than a packaged blend —
            ordered roughly west to east, Dhankuta to the Ilam–Panchthar border.
          </p>
        </div>
        <div className="tea-list">
          {teas.map((tea) => (
            <TeaCard key={tea.id} tea={tea} />
          ))}
        </div>
      </div>
    </section>
  );
}
