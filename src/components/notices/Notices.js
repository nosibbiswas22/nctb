'use client';
import useContentText from '@/i18n/useContentText';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { useSiteData } from '@/components/common/SiteData';
import { usePrefs } from '@/components/common/Providers';
import { A } from '@/components/common/SmartLink';

export default function Notices({ limit, searchable }) {
  const t = useTranslations('ui');
  const tc = useContentText();
  const { notices } = useSiteData();
  const [type, setType] = useState('সব');
  const [q, setQ] = useState('');
  const list = notices
    .filter((n) => (type === 'সব' || n.type === type) && `${n.title} ${tc(n.title)}`.toLowerCase().includes(q.toLowerCase()))
    .slice(0, limit);
  return (
    <>
      {searchable && <div className="search"><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('typeANoticeTitle')} /></div>}
      <div className="tabs">{['সব', 'সাধারণ', 'বিভিন্ন আদেশ'].map((x) => <button key={x} aria-pressed={x === type} onClick={() => setType(x)}>{tc(x)}</button>)}</div>
      {list.map((n) => <A className="notice" key={n.url} href={n.url}><time>{tc(n.date)}</time><span>{tc(n.title)}</span></A>)}
    </>
  );
}
