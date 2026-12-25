'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { translations as M } from '@/data/translations';

const Ctx = createContext(null);
export const usePrefs = () => useContext(Ctx);
export const bn = (v) => String(v).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);
export const enDigits = (v) => v.replace(/[০-৯]/g, (d) => '০১২৩৪৫৬৭৮৯'.indexOf(d));
const keys = Object.keys(M).filter((k) => k.length > 2).sort((a, b) => b.length - a.length);

function toEnglish(s) {
  if (M[s.trim()]) return s.replace(s.trim(), M[s.trim()]);
  return enDigits(keys.reduce((out, k) => out.split(k).join(M[k]), s));
}

export default function Providers({ children }) {
  const [prefs, setPrefs] = useState({ lang: 'bn', dark: false, size: 100 });
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try { setPrefs((p) => ({ ...p, ...JSON.parse(localStorage.getItem('prefs')) })); } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle('dark', prefs.dark);
    document.documentElement.lang = prefs.lang;
    if (ready) try { localStorage.setItem('prefs', JSON.stringify(prefs)); } catch {}
  }, [prefs, ready]);
  const t = (s) => (prefs.lang === 'en' ? toEnglish(s) : s);
  const update = (patch) => setPrefs((p) => ({ ...p, ...patch }));
  return <Ctx.Provider value={{ ...prefs, t, update }}>{children}</Ctx.Provider>;
}
