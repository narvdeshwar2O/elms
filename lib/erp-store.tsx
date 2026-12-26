"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { UserRole } from "./mock-data";
import { createErpActions } from "./erp-store/actions";
import { DEFAULT_STATE, ErpContextValue, ErpState, STORAGE_KEY } from "./erp-store/types";

const ErpContext = createContext<ErpContextValue | null>(null);

export function ErpProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<ErpState>(DEFAULT_STATE);
  const [role, setRole] = useState<UserRole>("Admin");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as Partial<ErpState>;
          setState({ ...DEFAULT_STATE, ...parsed });
        }
      } catch {
        // Fallback to defaults
      } finally {
        setHydrated(true);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state, hydrated]);

  const actions = useMemo(() => createErpActions(setState), []);

  return (
    <ErpContext.Provider value={{ ...state, role, setRole, hydrated, ...actions }}>
      {children}
    </ErpContext.Provider>
  );
}

export function useErp() {
  const ctx = useContext(ErpContext);
  if (!ctx) throw new Error("useErp must be used within an ErpProvider");
  return ctx;
}
