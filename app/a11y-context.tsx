"use client";

import { createContext, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "csst-a11y";

interface A11yContextValue {
  on: boolean;
  ready: boolean;
  setOn: (next: boolean) => void;
}

const A11yContext = createContext<A11yContextValue>({
  on: false,
  ready: false,
  setOn: () => {},
});

function apply(on: boolean) {
  if (on) document.documentElement.setAttribute("data-a11y", "true");
  else document.documentElement.removeAttribute("data-a11y");
}

export function A11yProvider({ children }: { children: React.ReactNode }) {
  const [on, setOnState] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY) === "on";
    setOnState(stored);
    apply(stored);
    setReady(true);
  }, []);

  const setOn = (next: boolean) => {
    setOnState(next);
    localStorage.setItem(STORAGE_KEY, next ? "on" : "off");
    apply(next);
  };

  return (
    <A11yContext.Provider value={{ on, ready, setOn }}>
      {children}
    </A11yContext.Provider>
  );
}

export function useA11y() {
  return useContext(A11yContext);
}
