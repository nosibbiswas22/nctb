'use client';
import { useEffect, useState } from 'react';
import { slides, memorial } from '@/data/home';
import { classes, classUrls, linkGroups } from '@/data/site';
import { usePrefs } from './Providers';
import { A, LinkGrid } from './SmartLink';
import { ClassShelf } from './Books';
import Content from './Content';
import Notices from './Notices';

const all = linkGroups.flatMap((g) => g.links);

function Search() {
  const { t } = usePrefs();
  const [q, setQ] = useState('');
  const words = q.toLowerCase().split(/\s+/).filter((w) => w.length > 1);
  const found = all.filter((l) => words.some((w) => `${l.title} ${l.keywords} ${t(l.title)}`.toLowerCase().includes(w))).slice(0, 5);
  return (
    <div className="search">
      <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('যেমন: বই, সিলেবাস, টেন্ডার')} />
      <div id="results">{found.map((l) => <A key={l.title} href={l.url}>{t(l.title)}</A>)}{words.length > 0 && !found.length && <p>{t('কিছু পাওয়া যায়নি। মিনাকে জিজ্ঞেস করুন।')}</p>}</div>
    </div>
  );
}

function Slider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (n) => setI((n + slides.length) % slides.length);
  useEffect(() => {
    if (paused || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % slides.length), 5000);
    return () => clearInterval(id);
  }, [paused]);
  return (
    <div className="slider">
      <div className="track" style={{ transform: `translateX(-${i * 100}%)` }}>
        {slides.map((s, k) => <A key={s.url} className="slide" href={s.url} tabIndex={k === i ? 0 : -1}><img src={s.image} alt={s.alt} /></A>)}
      </div>
      <button className="prev" aria-label="আগের ছবি" onClick={() => go(i - 1)}>‹</button>
      <button className="next" aria-label="পরের ছবি" onClick={() => go(i + 1)}>›</button>
      <button className="pause" aria-label="থামান বা চালান" onClick={() => setPaused(!paused)}>{paused ? '▶' : '❚❚'}</button>
    </div>
  );
}

function ClassPicker() {
  const { t } = usePrefs();
  const [i, setI] = useState(1);
  const level = i < 6 ? ['প্রাথমিক শিক্ষাক্রম', classUrls.primary] : i < 11 ? ['মাধ্যমিক শিক্ষাক্রম', classUrls.secondary] : ['উচ্চ মাধ্যমিক শিক্ষাক্রম', classUrls.higher];
  const links = [['২০২৬ সালের পাঠ্যপুস্তক', `/books?class=${i}`], level,
    i < 11 && ['শিক্ষক সহায়িকা', classUrls.guide],
    i > 0 && i < 6 && ['মূল্যায়ন নির্দেশিকা ২০২৬', classUrls.assessment],
    i > 8 && ['পুনর্বিন্যাসকৃত পাঠ্যসূচি', classUrls.syllabus],
  ].filter(Boolean).map(([title, url]) => ({ title, url }));
  return (
    <section>
      <h2>{t('শ্রেণি বেছে নিন')}</h2>
      <ClassShelf selected={i} onSelect={setI} />
      <div id="panel"><h2>{t(i ? `${classes[i].label} শ্রেণি` : 'প্রাক-প্রাথমিক')}</h2><LinkGrid links={links} /></div>
    </section>
  );
}

export default function Home() {
  const { t, size } = usePrefs();
  return (
    <main style={{ zoom: size / 100 }}>
      <div className="hero"><div className="wrap"><h1>{t('আপনার শ্রেণির বই ও নির্দেশিকা খুঁজুন')}</h1><Search /></div></div>
      <div className="wrap">
        <Slider />
        <Content nodes={memorial} />
        <ClassPicker />
        <section className="panel"><h2>{t('সর্বশেষ নোটিশ')}</h2><Notices limit={2} /><p><A className="link" href="/notices">{t('সব নোটিশ')}</A></p></section>
        <section><h2>{t('প্রয়োজনীয় সেবা')}</h2><LinkGrid links={[0, 2, 3, 9, 6, 7].map((n) => all[n])} /></section>
      </div>
    </main>
  );
}
