'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
export { toBanglaDigits as bn, enDigits } from '@/lib/digits';

// Visitor preferences (theme and text size). Language comes from the URL.
const Context = createContext(null);
export const usePrefs = () => useContext(Context);

export default function Providers({ children }) {
  const lang = useLocale();
  const [prefs, setPrefs] = useState({ dark: false, size: 100 });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try { setPrefs((p) => ({ ...p, ...JSON.parse(localStorage.getItem('prefs')) })); } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', prefs.dark);
    if (ready) try { localStorage.setItem('prefs', JSON.stringify(prefs)); } catch {}
  }, [prefs, ready]);

  const update = (patch) => setPrefs((p) => ({ ...p, ...patch }));
  return <Context.Provider value={{ ...prefs, lang, update }}>{children}</Context.Provider>;
}
