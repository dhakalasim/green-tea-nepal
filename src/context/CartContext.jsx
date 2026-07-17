import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { trackEvent } from "../lib/analytics.js";

const CartContext = createContext(null);
const STORAGE_KEY = "green-tea-nepal:cart";

function loadInitial() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadInitial);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const api = useMemo(() => {
    const key = (teaId, retailerUrl) => `${teaId}::${retailerUrl}`;

    return {
      items,
      count: items.reduce((sum, it) => sum + it.qty, 0),
      add(tea, retailer) {
        trackEvent("add_to_queue", { tea_id: tea.id, tea_name: tea.name, retailer_label: retailer.label });
        const k = key(tea.id, retailer.url);
        setItems((prev) => {
          const existing = prev.find((it) => it.key === k);
          if (existing) {
            return prev.map((it) => (it.key === k ? { ...it, qty: it.qty + 1 } : it));
          }
          return [
            ...prev,
            {
              key: k,
              teaId: tea.id,
              teaName: tea.name,
              garden: tea.garden,
              retailerLabel: retailer.label,
              retailerUrl: retailer.url,
              qty: 1,
            },
          ];
        });
      },
      remove(k) {
        setItems((prev) => prev.filter((it) => it.key !== k));
      },
      setQty(k, qty) {
        setItems((prev) =>
          prev
            .map((it) => (it.key === k ? { ...it, qty: Math.max(1, qty) } : it))
            .filter((it) => it.qty > 0)
        );
      },
      clear() {
        setItems([]);
      },
    };
  }, [items]);

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
