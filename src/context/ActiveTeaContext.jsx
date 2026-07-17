import { createContext, useContext, useState } from "react";

const ActiveTeaContext = createContext(null);

export function ActiveTeaProvider({ children }) {
  const [activeId, setActiveId] = useState(null);
  return (
    <ActiveTeaContext.Provider value={{ activeId, setActiveId }}>{children}</ActiveTeaContext.Provider>
  );
}

export function useActiveTea() {
  const ctx = useContext(ActiveTeaContext);
  if (!ctx) throw new Error("useActiveTea must be used within ActiveTeaProvider");
  return ctx;
}
