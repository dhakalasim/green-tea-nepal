import DetailMap from "./DetailMap.jsx";
import LocatorMap from "./LocatorMap.jsx";
import Legend from "./Legend.jsx";

export default function MapSection() {
  return (
    <section id="map">
      <div className="wrap">
        <div className="section-head">
          <h2>Where it actually grows</h2>
          <p>
            Nepal's tea belt is small enough to fit inside one afternoon's drive: the hills above Ilam and the
            ridge running through Dhankuta. The detail map below is illustrative, not surveyed — use the locator
            in the corner to see how this pocket sits inside the country.
          </p>
        </div>
        <div className="map-panel">
          <div className="map-stage">
            <DetailMap />
            <LocatorMap />
          </div>
          <div className="map-caption">
            <span>Base relief is stylized for legibility, not to scale.</span>
            <span className="mono">80.0–88.3°E · 26.3–30.5°N</span>
          </div>
          <Legend />
        </div>
      </div>
    </section>
  );
}
