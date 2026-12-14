"use client";

/**
 * BachatCard user preferences — Mere Cards + sheher selection.
 *
 * Sab kuch sirf isi browser ke localStorage mein save hota hai.
 * Koi card number kabhi nahi maanga jata — sirf card ka naam (slug).
 * Koi account nahi, koi server par data nahi.
 *
 * useSyncExternalStore istemal hota hai taake SSR par khaali selection
 * dikhe aur hydration ke baad asal selection aa jaye — doosri tab ki
 * tabdeeli bhi foran nazar aati hai.
 */

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

const KEY_CARDS = "bachatcard:my-cards";
const KEY_CITY = "bachatcard:city";
const KEY_ONLY_CITY = "bachatcard:only-my-city";

export type Prefs = {
  /** localStorage parh liya gaya hai (SSR/hydration ke baad true) */
  ready: boolean;
  /** selected card slugs */
  myCards: string[];
  toggleCard: (slug: string) => void;
  setMyCards: (slugs: string[]) => void;
  /** selected city slug ya null */
  city: string | null;
  setCity: (slug: string | null) => void;
  /** deals sirf mere sheher tak mehdood rakhein */
  onlyMyCity: boolean;
  setOnlyMyCity: (v: boolean) => void;
};

/* ------------------------- external store ------------------------- */

type Snapshot = {
  ready: boolean;
  myCards: string[];
  city: string | null;
  onlyMyCity: boolean;
};

const SERVER_SNAPSHOT: Snapshot = {
  ready: false,
  myCards: [],
  city: null,
  onlyMyCity: false,
};

let cachedRaw: string | null = null;
let cachedSnapshot: Snapshot = SERVER_SNAPSHOT;
const listeners = new Set<() => void>();

function readSnapshot(): Snapshot {
  const raw = [
    window.localStorage.getItem(KEY_CARDS) ?? "",
    window.localStorage.getItem(KEY_CITY) ?? "",
    window.localStorage.getItem(KEY_ONLY_CITY) ?? "",
  ].join("|");
  if (raw === cachedRaw) return cachedSnapshot;
  cachedRaw = raw;
  const [cardsRaw, cityRaw, onlyRaw] = raw.split("|");
  let myCards: string[] = [];
  try {
    const parsed: unknown = cardsRaw ? JSON.parse(cardsRaw) : [];
    if (Array.isArray(parsed)) {
      myCards = parsed.filter((x): x is string => typeof x === "string");
    }
  } catch {
    myCards = [];
  }
  cachedSnapshot = {
    ready: true,
    myCards,
    city: cityRaw || null,
    onlyMyCity: onlyRaw === "1",
  };
  return cachedSnapshot;
}

function emit() {
  cachedRaw = null; // agli read par fresh snapshot bane
  for (const l of listeners) l();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY_CARDS || e.key === KEY_CITY || e.key === KEY_ONLY_CITY) {
      emit();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function write(key: string, value: string | null) {
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
  } catch {
    /* storage band ho to selection save nahi hogi — site phir bhi chalegi */
  }
  emit();
}

/* --------------------------- provider ----------------------------- */

const PrefsContext = createContext<Prefs>({
  ready: false,
  myCards: [],
  toggleCard: () => {},
  setMyCards: () => {},
  city: null,
  setCity: () => {},
  onlyMyCity: false,
  setOnlyMyCity: () => {},
});

export function PrefsProvider({ children }: { children: ReactNode }) {
  const snapshot = useSyncExternalStore(
    subscribe,
    readSnapshot,
    () => SERVER_SNAPSHOT
  );

  const setMyCards = useCallback((slugs: string[]) => {
    write(KEY_CARDS, JSON.stringify([...new Set(slugs)]));
  }, []);

  const toggleCard = useCallback(
    (slug: string) => {
      const current = readSnapshot().myCards;
      setMyCards(
        current.includes(slug)
          ? current.filter((s) => s !== slug)
          : [...current, slug]
      );
    },
    [setMyCards]
  );

  const setCity = useCallback((slug: string | null) => {
    write(KEY_CITY, slug);
  }, []);

  const setOnlyMyCity = useCallback((v: boolean) => {
    write(KEY_ONLY_CITY, v ? "1" : "0");
  }, []);

  const value = useMemo<Prefs>(
    () => ({
      ready: snapshot.ready,
      myCards: snapshot.myCards,
      toggleCard,
      setMyCards,
      city: snapshot.city,
      setCity,
      onlyMyCity: snapshot.onlyMyCity,
      setOnlyMyCity,
    }),
    [snapshot, toggleCard, setMyCards, setCity, setOnlyMyCity]
  );

  return <PrefsContext.Provider value={value}>{children}</PrefsContext.Provider>;
}

export function usePrefs(): Prefs {
  return useContext(PrefsContext);
}
