'use client';
import useContentText from '@/i18n/useContentText';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import slides from '@/data/slides.json';
import memorial from '@/data/memorial.json';
import classUrls from '@/data/classUrls.json';
import { useSiteData } from '@/components/common/SiteData';
import { usePrefs } from '@/components/common/Providers';
import { A, LinkGrid } from '@/components/common/SmartLink';
import { ClassShelf, useBookText } from '@/components/books/Books';
import Content from '@/components/content/Content';
import Notices from '@/components/notices/Notices';

const SERVICES = ["/books", "/teacher-guide", "/syllabus", "/question-bank", "/officers", "/tenders", "/jobs", "/forms", "https://mail.nctb.gov.bd"];
// Only linked from the About page, so it is not part of the link groups
const SYSTEM = { title: 'পাঠ্যপুস্তকের চাহিদা ও বিতরণ সিস্টেম', url: '/about' };

function Search() {
  const all = useSiteData().links;
  const t = useTranslations('ui');
  const tc = useContentText();
  const [q, setQ] = useState('');
  const words = q.toLowerCase().split(/\s+/).filter((w) => w.length > 1);
  const found = all.filter((l) => words.some((w) => `${l.title} ${l.keywords} ${tc(l.title)}`.toLowerCase().includes(w))).slice(0, 5);
  return (
    <div className="search">
      <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('egBooksSyllabusTender')} />
      <div id="results">{found.map((l) => <A key={l.title} href={l.url}>{tc(l.title)}</A>)}{words.length > 0 && !found.length && <p>{t('nothingFoundAskMina')}</p>}</div>
    </div>
  );
}

function Slider() {
  const t = useTranslations('ui');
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
      <button className="prev" aria-label={t('prevSlide')} onClick={() => go(i - 1)}>‹</button>
      <button className="next" aria-label={t('nextSlide')} onClick={() => go(i + 1)}>›</button>
      <button className="pause" aria-label={t('pauseSlide')} onClick={() => setPaused(!paused)}>{paused ? '▶' : '❚❚'}</button>
    </div>
  );
}

function ClassPicker() {
  const t = useTranslations('ui');
  const { classTitle } = useBookText();
  const [i, setI] = useState(1);
  const level = i < 6 ? ['প্রাথমিক শিক্ষাক্রম', classUrls.primary] : i < 11 ? ['মাধ্যমিক শিক্ষাক্রম', classUrls.secondary] : ['উচ্চ মাধ্যমিক শিক্ষাক্রম', classUrls.higher];
  const links = [['২০২৬ সালের পাঠ্যপুস্তক', `/books?class=${i}`], level,
    i < 11 && ['শিক্ষক সহায়িকা', classUrls.guide],
    i > 0 && i < 6 && ['মূল্যায়ন নির্দেশিকা ২০২৬', classUrls.assessment],
    i > 8 && ['পুনর্বিন্যাসকৃত পাঠ্যসূচি', classUrls.syllabus],
  ].filter(Boolean).map(([title, url]) => ({ title, url }));
  return (
    <section>
      <h2>{t('chooseAClass')}</h2>
      <ClassShelf selected={i} onSelect={setI} />
      <div id="panel"><h2>{classTitle(i)}</h2><LinkGrid links={links} /></div>
    </section>
  );
}

export default function Home() {
  const all = useSiteData().links;
  const { size } = usePrefs();
  const t = useTranslations('ui');
  const tc = useContentText();
  return (
    <main style={{ zoom: size / 100 }}>
      <div className="hero"><div className="wrap"><h1>{t('findBooksAndGuidesFor')}</h1><Search /></div></div>
      <div className="wrap">
        <Slider />
        <Content nodes={memorial} />
        <ClassPicker />
        <section className="panel"><h2>{t('latestNotices')}</h2><Notices limit={2} /><p><A className="link" href="/notices">{t('allNotices')}</A></p></section>
        <section><h2>{t('essentialServices')}</h2><LinkGrid links={[...SERVICES.map((url) => all.find((link) => link.url === url)).filter(Boolean), SYSTEM]} /></section>
      </div>
    </main>
  );
}
