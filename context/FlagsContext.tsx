"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { FeatureFlags, DEFAULT_FLAGS, FLAGS_KEY } from "@/lib/flags";

interface FlagsContextType {
  flags: FeatureFlags;
  setFlag: (key: keyof FeatureFlags, value: boolean) => void;
  loaded: boolean;
}

const FlagsContext = createContext<FlagsContextType>({
  flags: DEFAULT_FLAGS,
  setFlag: () => {},
  loaded: false,
});

export function FlagsProvider({ children }: { children: ReactNode }) {
  const [flags, setFlags] = useState<FeatureFlags>(DEFAULT_FLAGS);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(FLAGS_KEY);
      if (stored) {
        setFlags({ ...DEFAULT_FLAGS, ...JSON.parse(stored) });
      }
    } catch {
      // ignore
    }
    setLoaded(true);
  }, []);

  const setFlag = (key: keyof FeatureFlags, value: boolean) => {
    const next = { ...flags, [key]: value };
    setFlags(next);
    try {
      localStorage.setItem(FLAGS_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  return (
    <FlagsContext.Provider value={{ flags, setFlag, loaded }}>
      {children}
    </FlagsContext.Provider>
  );
}

export function useFlags() {
  return useContext(FlagsContext);
}
