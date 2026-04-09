import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type Flags = { homeClassic: boolean; tasbehHide: boolean };

type TabBarVisibilityValue = {
  tabBarHidden: boolean;
  setHomeClassicHidden: (hidden: boolean) => void;
  setTasbehTabHidden: (hidden: boolean) => void;
};

const TabBarVisibilityContext = createContext<TabBarVisibilityValue | null>(
  null,
);

export function TabBarVisibilityProvider({ children }: { children: ReactNode }) {
  const [flags, setFlags] = useState<Flags>({
    homeClassic: false,
    tasbehHide: false,
  });

  const setHomeClassicHidden = useCallback((hidden: boolean) => {
    setFlags((f) => (f.homeClassic === hidden ? f : { ...f, homeClassic: hidden }));
  }, []);

  const setTasbehTabHidden = useCallback((hidden: boolean) => {
    setFlags((f) => (f.tasbehHide === hidden ? f : { ...f, tasbehHide: hidden }));
  }, []);

  const tabBarHidden = flags.homeClassic || flags.tasbehHide;

  const value = useMemo(
    () => ({
      tabBarHidden,
      setHomeClassicHidden,
      setTasbehTabHidden,
    }),
    [tabBarHidden, setHomeClassicHidden, setTasbehTabHidden],
  );

  return (
    <TabBarVisibilityContext.Provider value={value}>
      {children}
    </TabBarVisibilityContext.Provider>
  );
}

export function useTabBarVisibility() {
  const ctx = useContext(TabBarVisibilityContext);
  if (!ctx) {
    throw new Error("useTabBarVisibility must be used inside TabBarVisibilityProvider");
  }
  return ctx;
}
