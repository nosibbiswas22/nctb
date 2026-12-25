'use client';
import { useState } from 'react';
import { Mail, Phone, User } from 'lucide-react';
import { officers } from '@/data/officers';
import { bn, enDigits, usePrefs } from './Providers';

const PER_PAGE = 12;
const wings = [...new Set(officers.map((o) => o.wing))];

function OfficerCard({ o }) {
  const { t } = usePrefs();
  return (
    <article className="ocard">
      <span className="oava"><User />{o.photo && <img src={o.photo} alt="" loading="lazy" onError={(e) => (e.target.style.display = 'none')} />}</span>
      <div><h3>{o.name}</h3><p>{o.title}</p>{o.intercom && <small>{t('ইন্টারকম')}: {bn(o.intercom)}</small>}</div>
      <div className="oacts">
        {o.mobile && <a href={`tel:${o.mobile}`}><Phone />{bn(o.mobile)}</a>}
        {o.email && <a href={`mailto:${o.email}@nctb.gov.bd`}><Mail />{t('ইমেইল')}</a>}
      </div>
    </article>
  );
}

export default function Officers() {
  const { t } = usePrefs();
  const [q, setQ] = useState('');
  const [wing, setWing] = useState('');
  const [page, setPage] = useState(1);
  const term = enDigits(q.trim().toLowerCase());
  const found = officers.filter((o) => (!wing || o.wing === wing) && Object.values(o).join(' ').toLowerCase().includes(term));
  const shown = found.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  return (
    <div className="wrap bn-all">
      <div className="obar">
        <input type="search" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} placeholder={t('যেমন: চেয়ারম্যান, বিতরণ')} />
        <select value={wing} onChange={(e) => { setWing(e.target.value); setPage(1); }}><option value="">{t('সকল শাখা')}</option>{wings.map((w) => <option key={w}>{w}</option>)}</select>
      </div>
      <p id="ocount">{found.length ? `${bn(found.length)} জন কর্মকর্তা` : t('কাউকে পাওয়া যায়নি।')}</p>
      {[...new Set(shown.map((o) => o.wing))].map((w) => (
        <section key={w}><h2>{w}</h2><div className="ogrid">{shown.filter((o) => o.wing === w).map((o) => <OfficerCard key={o.name + o.title} o={o} />)}</div></section>
      ))}
      <nav id="opage">{found.length > PER_PAGE && Array.from({ length: Math.ceil(found.length / PER_PAGE) }, (_, i) => <button key={i} aria-current={page === i + 1 ? 'page' : undefined} onClick={() => setPage(i + 1)}>{bn(i + 1)}</button>)}</nav>
    </div>
  );
}
