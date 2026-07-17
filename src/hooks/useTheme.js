import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "green-tea-nepal:theme";

function getStored() {
  const v = localStorage.getItem(STORAGE_KEY);
  return v === "light" || v === "dark" ? v : null;
}

export function useTheme() {
  // Defaults to dark unless the visitor has explicitly chosen light before.
  const [theme, setTheme] = useState(() => getStored() ?? "dark");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  const toggle = useCallback(() => {
    setTheme((t) => (t === "dark" ? "light" : "dark"));
  }, []);

  return { theme, toggle };
}
