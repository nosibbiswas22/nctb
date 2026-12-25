'use client';
import useContentText from '@/i18n/useContentText';
import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import { Send, Trash2, X } from 'lucide-react';
import chatRules from '@/data/chatRules.json';
import { useSiteData } from '@/components/common/SiteData';
import { usePrefs } from '@/components/common/Providers';
import { A } from '@/components/common/SmartLink';

const hello = { text: 'আসসালামু আলাইকুম! আমি মিনা। বই, সিলেবাস, নোটিশ বা আবেদন খুঁজতে সাহায্য করতে পারি।', links: [] };

function reply(q) {
  const rule = chatRules.find((r) => new RegExp(r.pattern, 'i').test(q));
  if (rule) return { text: rule.text, links: rule.links };
  return { text: 'দুঃখিত, বুঝতে পারিনি। নিচের একটি বিষয় বেছে নিন।', links: [] };
}

export default function Chat() {
  const t = useTranslations('ui');
  const tc = useContentText();
  const all = useSiteData().links;
  const [open, setOpen] = useState(false);
  const [log, setLog] = useState([]);
  const [text, setText] = useState('');
  const box = useRef(null);
  const send = (q) => q.trim() && setLog((l) => [...l, { me: true, text: q }, reply(q)]);
  useEffect(() => {
    const show = () => setOpen(true);
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('open-mina', show);
    window.addEventListener('keydown', esc);
    return () => { window.removeEventListener('open-mina', show); window.removeEventListener('keydown', esc); };
  }, []);
  useEffect(() => { if (box.current) box.current.scrollTop = box.current.scrollHeight; }, [log, open]);
  return (
    <>
      <button id="fab" aria-expanded={open} onClick={() => setOpen(!open)}><img src="/images/agent-mina.webp" alt="" /><span>{t('askMina')}</span></button>
      <div id="chat" role="dialog" hidden={!open}>
        <div className="chead">
          <span className="ava"><img src="/images/agent-mina.webp" alt="" /></span>
          <div className="who"><strong>{t('mina')}</strong><small>{t('automatedAssistant')}</small></div>
          <button id="clear" aria-label={t('clear')} onClick={() => setLog([])}><Trash2 /></button>
          <button id="close" aria-label={t('close')} onClick={() => setOpen(false)}><X /></button>
        </div>
        <div id="log" ref={box}>
          {[hello, ...log].map((m, i) => <div key={i} className={m.me ? 'me' : ''}>{m.me ? m.text : tc(m.text)}{m.links?.map((n) => <A key={n} href={all[n].url}>{tc(all[n].title)}</A>)}</div>)}
        </div>
        <div id="chips">{['বই', 'সিলেবাস', 'নোটিশ', 'চাকরি', 'টেন্ডার'].map((c) => <button key={c} onClick={() => send(c)}>{tc(c)}</button>)}</div>
        <form id="ask" onSubmit={(e) => { e.preventDefault(); send(text); setText(''); }}>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder={t('typeYourQuestion')} />
          <button aria-label={t('send')}><Send /></button>
        </form>
      </div>
    </>
  );
}
