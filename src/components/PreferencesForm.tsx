// Esercizio 5 — Form preferenze con localStorage (load all mount, save on change)
import { useEffect, useState } from "react";

type Preferences = {
  theme: "light" | "dark";
  language: "it" | "en";
};

const STORAGE_KEY = "prefs.v1";
const DEFAULT_PREFS: Preferences = { theme: "light", language: "it" };

function parseStored(raw: string | null): Preferences | null {
  if (!raw) return null;
  try {
    const obj = JSON.parse(raw);
    const theme: Preferences["theme"] =
      obj?.theme === "dark" || obj?.theme === "light"
        ? obj.theme
        : DEFAULT_PREFS.theme;
    const language: Preferences["language"] =
      obj?.language === "en" || obj?.language === "it"
        ? obj.language
        : DEFAULT_PREFS.language;
    return { theme, language };
  } catch {
    return null;
  }
}

export default function PreferencesForm() {
  const [prefs, setPrefs] = useState<Preferences>(DEFAULT_PREFS);

  // 1) Load al mount
  useEffect(() => {
    if (typeof window === "undefined") return; // SSR safety
    const parsed = parseStored(localStorage.getItem(STORAGE_KEY));
    if (parsed) setPrefs(parsed);
  }, []);

  // 2) Save a ogni modifica
  useEffect(() => {
    if (typeof window === "undefined") return; // SSR safety
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // niente drammi se lo storage è pieno o bloccato
    }
  }, [prefs]);

  return (
    <form
      className="flex flex-col gap-4 p-4 max-w-sm"
      onSubmit={(e) => e.preventDefault()}
    >
      <div className="flex flex-col gap-1">
        <label htmlFor="theme" className="text-sm">
          Tema
        </label>
        <select
          id="theme"
          className="rounded-lg border px-3 py-2"
          value={prefs.theme}
          onChange={(e) =>
            setPrefs((p) => ({
              ...p,
              theme: e.target.value as Preferences["theme"],
            }))
          }
        >
          <option value="light">light</option>
          <option value="dark">dark</option>
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="language" className="text-sm">
          Lingua
        </label>
        <select
          id="language"
          className="rounded-lg border px-3 py-2"
          value={prefs.language}
          onChange={(e) =>
            setPrefs((p) => ({
              ...p,
              language: e.target.value as Preferences["language"],
            }))
          }
        >
          <option value="it">it</option>
          <option value="en">en</option>
        </select>
      </div>

      <div className="rounded-2xl border p-3 text-sm shadow">
        <p className="opacity-80">Preferenze correnti</p>
        <p>
          Tema: <strong>{prefs.theme}</strong>
        </p>
        <p>
          Lingua: <strong>{prefs.language}</strong>
        </p>
      </div>
    </form>
  );
}
