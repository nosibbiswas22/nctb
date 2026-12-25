'use client';
import { useEffect, useState } from 'react';
import { BookOpen } from 'lucide-react';
import { books, tribes } from '@/data/books';
import { classes } from '@/data/site';
import { bn, usePrefs } from './Providers';
import { A } from './SmartLink';

const className = (c) => (c === 0 ? 'প্রাক-প্রাথমিক' : c === 9 ? 'নবম-দশম শ্রেণি' : c === 11 ? 'একাদশ-দ্বাদশ শ্রেণি' : `${bn(c)} শ্রেণি`);
const STREAM = { general: 'সাধারণ', ebtedayi: 'ইবতেদায়ি', dakhil: 'দাখিল', vocational: 'কারিগরি' };
// ইবতেদায়ি for classes 1-5, দাখিল and কারিগরি for 6-10. সাধারণ is always there.
const streamsFor = (i) => {
  const keys = i === null ? Object.keys(STREAM) : i >= 1 && i <= 5 ? ['general', 'ebtedayi'] : i >= 6 && i <= 10 ? ['general', 'dakhil', 'vocational'] : ['general'];
  return keys.map((k) => [k, STREAM[k]]);
};
// Keeps a madrasah choice when moving between class 1-5 and 6-10.
const streamFor = (i, level) => {
  const keys = streamsFor(i).map(([k]) => k);
  if (keys.includes(level)) return level;
  const pair = { ebtedayi: 'dakhil', dakhil: 'ebtedayi' }[level];
  return keys.includes(pair) ? pair : 'general';
};
const streamNames = { ebtedayi: 'ইবতেদায়ি', dakhil: 'দাখিল', vocational: 'কারিগরি' };
const LATEST = 2026;
const years = [2026, 2025, 2024, 2023, 2022, 2021].map((y) => [String(y), bn(y)]);
const archive = { 2025: '6922df2c933eb65569e20586', 2024: '6922de68933eb65569e1a70c', 2023: '6922dd35933eb65569e13f12', 2022: '6922dce3933eb65569e12943', 2021: '6922dbc9933eb65569e0c85a' };
const shelfTitle = (i) => (i === null ? 'সকল শ্রেণি' : i === 0 ? 'প্রাক-প্রাথমিক' : `${bn(i)} শ্রেণি`);
const STORE = 'book-filters-v3';

export function ClassShelf({ selected, onSelect }) {
  const { t } = usePrefs();
  return (
    <div className="shelf" role="group">
      {classes.map((c, i) => <button key={i} className="book" style={{ '--c': c.color, '--h': `${110 + (i % 3) * 14}px` }} aria-pressed={selected === i} onClick={() => onSelect(i)}>{t(c.label)}</button>)}
    </div>
  );
}

function BookCard({ book }) {
  const { t } = usePrefs();
  const meta = className(book.cls) + (streamNames[book.level] ? `, ${streamNames[book.level]}` : '') + (book.tribe ? `, ${book.tribe}` : '');
  return (
    <A className="bcard" href={`/reader?id=${book.id}`}>
      <div className="cover"><span>{book.name}</span><img src={`https://drive.google.com/thumbnail?id=${book.id}&sz=w400`} alt="" loading="lazy" referrerPolicy="no-referrer" onError={(e) => (e.target.style.display = 'none')} /></div>
      <h3>{book.name}</h3><small>{t(meta)}</small><span className="read"><BookOpen />{t('বই পড়ুন')}</span>
    </A>
  );
}

export function BookGrid({ items }) {
  const { t } = usePrefs();
  return items.length
    ? <div className="bgrid">{items.map((b) => <BookCard key={b.id + b.name} book={b} />)}</div>
    : <p className="empty">{t('এই বাছাইয়ে কোনো বই নেই। অন্য শ্রেণি বা ফিল্টার বেছে নিন।')}</p>;
}

function Select({ label, value, onChange, options }) {
  const { t } = usePrefs();
  return <label><span>{t(label)}</span><select value={value} onChange={(e) => onChange(e.target.value)}>{options.map(([v, l]) => <option key={v} value={v}>{t(l)}</option>)}</select></label>;
}

export default function BookBrowser({ initialClass = null }) {
  const { t } = usePrefs();
  const [f, setF] = useState({ cls: initialClass, level: 'general', year: String(LATEST), ver: '', tribe: '' });
  const [ready, setReady] = useState(false);
  const set = (patch) => setF((old) => ({ ...old, ...patch }));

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
      <h2>{t('শ্রেণি বেছে নিন')}</h2>
      <ClassShelf selected={f.cls} onSelect={(cls) => set({ cls, level: streamFor(cls, f.level) })} />
      <div className="filters" style={{ flexWrap: 'wrap' }}>
        <h2 style={{ gridColumn: '1 / -1', flexBasis: '100%', margin: 0, paddingBottom: 12, borderBottom: '1px solid rgba(0,0,0,.12)' }}>{t(shelfTitle(f.cls))}</h2>
        <Select label="স্তর" value={f.level} onChange={(level) => set({ level })} options={streamsFor(f.cls)} />
        <Select label="শিক্ষাবর্ষ" value={f.year} onChange={(year) => set({ year })} options={years} />
        <Select label="ভার্সন" value={f.ver} onChange={(ver) => set({ ver })} options={[['', 'সব ভার্সন'], ['bn', 'বাংলা'], ['en', 'ইংরেজি']]} />
        <Select label="ক্ষুদ্র নৃ-গোষ্ঠী" value={f.tribe} onChange={(tribe) => set({ tribe })} options={[['', 'সাধারণ বই'], ['all', 'সব নৃ-গোষ্ঠী'], ...tribes.map((x) => [x, x])]} />
      </div>
      {yearBooks.length === 0 && archive[f.year]
        ? <p className="empty">{t('এই শিক্ষাবর্ষের বই এখনো যোগ করা হয়নি।')} <a href={`https://nctb.gov.bd/pages/static-pages/${archive[f.year]}`} target="_blank" rel="noreferrer">{t('এনসিটিবির সাইটে দেখুন')}</a></p>
        : <BookGrid items={items} />}
    </div>
  );
}

export function ClassBooks({ list }) {
  const { t } = usePrefs();
  const [q, setQ] = useState('');
  const items = books.filter((b) => b.list === list && b.name.toLowerCase().includes(q.toLowerCase()));
  return <><div className="obar"><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('বইয়ের নাম লিখুন')} /></div><BookGrid items={items} /></>;
}
