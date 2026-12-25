'use client';
import { useState } from 'react';
import { notices } from '@/data/site';
import { usePrefs } from './Providers';
import { A } from './SmartLink';

export default function Notices({ limit, searchable }) {
  const { t } = usePrefs();
  const [type, setType] = useState('সব');
  const [q, setQ] = useState('');
  const list = notices
    .filter((n) => (type === 'সব' || n.type === type) && `${n.title} ${t(n.title)}`.toLowerCase().includes(q.toLowerCase()))
    .slice(0, limit);
  return (
    <>
      {searchable && <div className="search"><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('নোটিশের শিরোনাম লিখুন')} /></div>}
      <div className="tabs">{['সব', 'সাধারণ', 'বিভিন্ন আদেশ'].map((x) => <button key={x} aria-pressed={x === type} onClick={() => setType(x)}>{t(x)}</button>)}</div>
      {list.map((n) => <A className="notice" key={n.url} href={n.url}><time>{t(n.date)}</time><span>{t(n.title)}</span></A>)}
    </>
  );
}
