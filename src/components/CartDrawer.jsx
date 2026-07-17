import { useCart } from "../context/CartContext.jsx";
import { trackEvent } from "../lib/analytics.js";

function groupByRetailer(items) {
  const groups = new Map();
  for (const item of items) {
    if (!groups.has(item.retailerLabel)) {
      groups.set(item.retailerLabel, { retailerLabel: item.retailerLabel, retailerUrl: item.retailerUrl, items: [] });
    }
    groups.get(item.retailerLabel).items.push(item);
  }
  return [...groups.values()];
}

export default function CartDrawer({ open, onClose }) {
  const { items, remove, setQty, clear } = useCart();
  const groups = groupByRetailer(items);

  return (
    <>
      <div className={`drawer-scrim${open ? " open" : ""}`} onClick={onClose} aria-hidden="true" />
      <aside className={`drawer${open ? " open" : ""}`} role="dialog" aria-label="Buying queue" aria-hidden={!open}>
        <div className="drawer-head">
          <h2>Your queue</h2>
          <button className="drawer-close" onClick={onClose} aria-label="Close queue">
            ×
          </button>
        </div>

        <p className="drawer-note">
          This queue lives only in your browser. Nothing is purchased here — each group below hands off to the
          seller's own store to check out.
        </p>

        {groups.length === 0 && <p className="drawer-empty">Nothing queued yet. Add a tea from the list to get started.</p>}

        <div className="drawer-groups">
          {groups.map((g) => (
            <div className="drawer-group" key={g.retailerLabel}>
              <div className="drawer-group-head">
                <span>{g.retailerLabel}</span>
              </div>
              <ul className="drawer-items">
                {g.items.map((it) => (
                  <li key={it.key}>
                    <div className="drawer-item-info">
                      <span className="drawer-item-name">{it.teaName}</span>
                      <span className="drawer-item-garden">{it.garden}</span>
                    </div>
                    <div className="drawer-item-controls">
                      <button aria-label="Decrease quantity" onClick={() => setQty(it.key, it.qty - 1)}>
                        −
                      </button>
                      <span className="qty">{it.qty}</span>
                      <button aria-label="Increase quantity" onClick={() => setQty(it.key, it.qty + 1)}>
                        +
                      </button>
                      <button className="drawer-remove" aria-label="Remove item" onClick={() => remove(it.key)}>
                        Remove
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              <a
                className="buy"
                href={g.retailerUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("retailer_click", { retailer_label: g.retailerLabel })}
              >
                Continue to {g.retailerLabel} ↗
              </a>
            </div>
          ))}
        </div>

        {groups.length > 0 && (
          <button className="buy secondary drawer-clear" onClick={clear}>
            Clear queue
          </button>
        )}
      </aside>
    </>
  );
}
