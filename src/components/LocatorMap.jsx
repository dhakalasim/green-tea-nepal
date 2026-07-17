import { DETAIL, LOC, NEPAL_OUTLINE, projectLoc } from "../data/geo.js";

export default function LocatorMap() {
  const outlinePoints = NEPAL_OUTLINE.map(([lon, lat]) => projectLoc(lon, lat).join(",")).join(" ");
  const boxCorners = [
    [DETAIL.lonMin, DETAIL.latMin],
    [DETAIL.lonMax, DETAIL.latMin],
    [DETAIL.lonMax, DETAIL.latMax],
    [DETAIL.lonMin, DETAIL.latMax],
  ]
    .map(([lon, lat]) => projectLoc(lon, lat).join(","))
    .join(" ");

  return (
    <div className="locator">
      <svg viewBox={`0 0 ${LOC.w} ${LOC.h}`} role="img" aria-label="Locator map showing where the detail map sits within Nepal">
        <polygon points={outlinePoints} fill="var(--jade-soft)" stroke="var(--moss)" strokeWidth="1" />
        <polygon points={boxCorners} fill="var(--marigold)" fillOpacity="0.35" stroke="var(--marigold)" strokeWidth="1.2" />
      </svg>
      <div className="cap">Nepal — detail area</div>
    </div>
  );
}
