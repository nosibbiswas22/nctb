"use client";
import useContentText from "@/i18n/useContentText";
import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { BookOpen, Download, RotateCcw } from "lucide-react";
import tribes from "@/data/tribes.json";
import classes from "@/data/classes.json";
import { useSiteData } from "@/components/common/SiteData";
import { bn, enDigits, usePrefs } from "@/components/common/Providers";
import { A } from "@/components/common/SmartLink";

// const className = (c) => (c === 0 ? 'প্রাক-প্রাথমিক' : c === 9 ? 'নবম-দশম শ্রেণি' : c === 11 ? 'একাদশ-দ্বাদশ শ্রেণি' : `${bn(c)} শ্রেণি`);
const STREAM = {
  general: "সাধারণ",
  ebtedayi: "ইবতেদায়ি",
  dakhil: "দাখিল",
  vocational: "কারিগরি",
};
// ইবতেদায়ি for classes 1-5, দাখিল and কারিগরি for 6-10. সাধারণ is always there.
const streamsFor = (i) => {
  const keys =
    i === null
      ? Object.keys(STREAM)
      : i >= 1 && i <= 5
        ? ["general", "ebtedayi"]
        : i >= 6 && i <= 10
          ? ["general", "dakhil", "vocational"]
          : ["general"];
  return keys.map((k) => [k, STREAM[k]]);
};
// Keeps a madrasah choice when moving between class 1-5 and 6-10.
const streamFor = (i, level) => {
  const keys = streamsFor(i).map(([k]) => k);
  if (keys.includes(level)) return level;
  const pair = { ebtedayi: "dakhil", dakhil: "ebtedayi" }[level];
  return keys.includes(pair) ? pair : "general";
};
const streamNames = {
  ebtedayi: "ইবতেদায়ি",
  dakhil: "দাখিল",
  vocational: "কারিগরি",
};
const LATEST = 2026;
const years = [2026, 2025, 2024, 2023, 2022, 2021].map((y) => [
  String(y),
  bn(y),
]);
const archive = {
  2025: "6922df2c933eb65569e20586",
  2024: "6922de68933eb65569e1a70c",
  2023: "6922dd35933eb65569e13f12",
  2022: "6922dce3933eb65569e12943",
  2021: "6922dbc9933eb65569e0c85a",
};
// const shelfTitle = (i) => (i === null ? 'সকল শ্রেণি' : i === 0 ? 'প্রাক-প্রাথমিক' : `${bn(i)} শ্রেণি`);
const ENGLISH = {
  স্তর: "Level",
  শিক্ষাবর্ষ: "Academic year",
  ভার্সন: "Version",
  "ক্ষুদ্র নৃ-গোষ্ঠী": "Ethnic group",
  সাধারণ: "General",
  ইবতেদায়ি: "Ebtedayi",
  দাখিল: "Dakhil",
  কারিগরি: "Vocational",
  "সব ভার্সন": "All versions",
  বাংলা: "Bangla",
  ইংরেজি: "English",
  "সাধারণ বই": "General books",
  "সব নৃ-গোষ্ঠী": "All ethnic groups",
};

export function useBookText() {
  const locale = useLocale();
  const tc = useContentText();
  const en = locale === "en";
  const text = (value) => {
    if (!en) return value;
    return (
      ENGLISH[value] ?? (/^[০-৯]+$/.test(value) ? enDigits(value) : tc(value))
    );
  };
  const classTitle = (c) => {
    if (c === null) return en ? "All classes" : "সকল শ্রেণি";
    if (c === 0) return en ? "Pre-primary" : "প্রাক-প্রাথমিক";
    return en ? `Class ${c}` : `${bn(c)} শ্রেণি`;
  };
  const bookClass = (c) => {
    if (c === 9) return en ? "Classes 9–10" : "নবম-দশম শ্রেণি";
    if (c === 11) return en ? "Classes 11–12" : "একাদশ-দ্বাদশ শ্রেণি";
    return classTitle(c);
  };
  return { text, classTitle, bookClass };
}
const STORE = "book-filters-v3";

export function ClassShelf({ selected, onSelect }) {
  const t = useTranslations("ui");
  const tc = useContentText();
  return (
    <div className="shelf" role="group">
      {classes.map((c, i) => (
        <button
          key={i}
          className="book"
          style={{ "--c": c.color, "--h": `${110 + (i % 3) * 14}px` }}
          aria-pressed={selected === i}
          onClick={() => onSelect(i)}
        >
          {tc(c.label)}
        </button>
      ))}
    </div>
  );
}

function BookCard({ book }) {
  const t = useTranslations("ui");
  const tc = useContentText();
  const { text, bookClass } = useBookText();
  const meta = [
    bookClass(book.cls),
    streamNames[book.level] && text(streamNames[book.level]),
    book.tribe && text(book.tribe),
  ]
    .filter(Boolean)
    .join(", ");
  const readUrl = `/reader?id=${book.id}`;
  const downloadUrl = `https://drive.google.com/uc?export=download&id=${book.id}`;

  return (
    <div className="bcard">
      <A
        href={readUrl}
        style={{
          display: "contents",
          color: "inherit",
          textDecoration: "none",
        }}
      >
        <div className="cover">
          <span>{book.name}</span>
          <img
            src={`https://drive.google.com/thumbnail?id=${book.id}&sz=w400`}
            alt=""
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={(e) => (e.target.style.display = "none")}
          />
        </div>
        <h3>{book.name}</h3>
        <small>{tc(meta)}</small>
      </A>

      <div
        style={{
          display: "flex",
          alignItems: "stretch",
          gap: 8,
          marginTop: "auto",
        }}
      >
        <A className="read" href={readUrl} style={{ flex: 1 }}>
          <BookOpen />
          {t("readBook")}
        </A>
        <a
          className="read"
          href={downloadUrl}
          aria-label={`${t("download")}: ${book.name}`}
          title={t("download")}
          style={{
            flex: "0 0 auto",
            display: "grid",
            placeItems: "center",
            width: 42,
            background: "#fff",
            color: "var(--green)",
          }}
        >
          <Download size={18} />
        </a>
      </div>
    </div>
  );
}

export function BookGrid({ items }) {
  const t = useTranslations("ui");
  const tc = useContentText();
  return items.length ? (
    <div className="bgrid">
      {items.map((b) => (
        <BookCard key={b.id + b.name} book={b} />
      ))}
    </div>
  ) : (
    <p className="empty">{t("class")}</p>
  );
}

function Select({ label, value, onChange, options }) {
  const { text } = useBookText();
  return (
    <label>
      <span>{text(label)}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map(([v, l]) => (
          <option key={v} value={v}>
            {text(l)}
          </option>
        ))}
      </select>
    </label>
  );
}
const DEFAULT_FILTERS = { level: 'general', year: String(LATEST), ver: '', tribe: '' };

export default function BookBrowser({ books, initialClass = null }) {
  const t = useTranslations('ui');
  const { classTitle } = useBookText();
  const locale = useLocale();
  const [f, setF] = useState({ cls: initialClass, ...DEFAULT_FILTERS });
  const [ready, setReady] = useState(false);
  const set = (patch) => setF((old) => ({ ...old, ...patch }));

  // Reset the filters but keep the selected class
  const reset = () => set(DEFAULT_FILTERS);
  const isDefault = Object.entries(DEFAULT_FILTERS).every(([key, value]) => f[key] === value);

  // Restore the last choice (for example after coming back from the reader).
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORE));
      if (saved && saved.initialClass === initialClass) setF(saved.f);
    } catch {}
    setReady(true);
  }, [initialClass]);

  useEffect(() => {
    if (!ready) return;
    try { sessionStorage.setItem(STORE, JSON.stringify({ initialClass, f })); } catch {}
  }, [ready, f, initialClass]);

  const cls = f.cls === null ? null : f.cls === 10 ? 9 : Math.min(f.cls, 11);
  const yearBooks = books.filter((b) => String(b.year || LATEST) === f.year);
  const items = yearBooks.filter((b) =>
    (cls === null || b.cls === cls) && (b.level || 'general') === f.level &&
    (!f.ver || b.versions.includes(f.ver)) && (f.tribe === 'all' ? b.tribe : b.tribe === f.tribe));

  return (
    <div className="wrap bn-all">
      <h2>{t('chooseAClass')}</h2>
      <ClassShelf selected={f.cls} onSelect={(cls) => set({ cls, level: streamFor(cls, f.level) })} />
      <div className="filters" style={{ flexWrap: 'wrap' }}>
        <h2 style={{ gridColumn: '1 / -1', flexBasis: '100%', margin: 0, paddingBottom: 12, borderBottom: '1px solid rgba(0,0,0,.12)' }}>{classTitle(f.cls)}</h2>
        <Select label="স্তর" value={f.level} onChange={(level) => set({ level })} options={streamsFor(f.cls)} />
        <Select label="শিক্ষাবর্ষ" value={f.year} onChange={(year) => set({ year })} options={years} />
        <Select label="ভার্সন" value={f.ver} onChange={(ver) => set({ ver })} options={[['', 'সব ভার্সন'], ['bn', 'বাংলা'], ['en', 'ইংরেজি']]} />
        <Select label="ক্ষুদ্র নৃ-গোষ্ঠী" value={f.tribe} onChange={(tribe) => set({ tribe })} options={[['', 'সাধারণ বই'], ['all', 'সব নৃ-গোষ্ঠী'], ...tribes.map((x) => [x, x])]} />
        <button type="button" onClick={reset} disabled={isDefault} style={{ alignSelf: 'end', justifySelf: 'start', display: 'inline-flex', alignItems: 'center', gap: 6, height: 42, padding: '0 16px', border: '1px solid currentColor', borderRadius: 8, background: 'transparent', color: 'inherit', font: 'inherit', cursor: isDefault ? 'default' : 'pointer', opacity: isDefault ? 0.45 : 1 }}>
          <RotateCcw size={16} />{locale === 'en' ? 'Reset' : 'রিসেট'}
        </button>
      </div>
      {yearBooks.length === 0 && archive[f.year]
        ? <p className="empty">{t('textSmaller2')} <a href={`https://nctb.gov.bd/pages/static-pages/${archive[f.year]}`} target="_blank" rel="noreferrer">{t('nctb')}</a></p>
        : <BookGrid items={items} />}
    </div>
  );
}

export function ClassBooks({ list }) {
  const { books } = useSiteData();
  const t = useTranslations("ui");
  const tc = useContentText();
  const [q, setQ] = useState("");
  const items = books.filter(
    (b) => b.list === list && b.name.toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <>
      <div className="obar">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t("textSmaller3")}
        />
      </div>
      <BookGrid items={items} />
    </>
  );
}
