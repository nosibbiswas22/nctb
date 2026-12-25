'use client';
import { useEffect, useRef, useState } from 'react';
import { Send, Trash2, X } from 'lucide-react';
import { chatRules, linkGroups } from '@/data/site';
import { usePrefs } from './Providers';
import { A } from './SmartLink';

const all = linkGroups.flatMap((g) => g.links);
const hello = { text: 'আসসালামু আলাইকুম! আমি মিনা। বই, সিলেবাস, নোটিশ বা আবেদন খুঁজতে সাহায্য করতে পারি।', links: [] };

function reply(q) {
  const rule = chatRules.find((r) => new RegExp(r.pattern, 'i').test(q));
  if (rule) return { text: rule.text, links: rule.links };
  return { text: 'দুঃখিত, বুঝতে পারিনি। নিচের একটি বিষয় বেছে নিন।', links: [] };
}

export default function Chat() {
  const { t } = usePrefs();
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
      <button id="fab" aria-expanded={open} onClick={() => setOpen(!open)}><img src="/images/agent-mina.webp" alt="" /><span>{t('মিনাকে জিজ্ঞেস করুন')}</span></button>
      <div id="chat" role="dialog" hidden={!open}>
        <div className="chead">
          <span className="ava"><img src="/images/agent-mina.webp" alt="" /></span>
          <div className="who"><strong>{t('মিনা')}</strong><small>{t('স্বয়ংক্রিয় সহায়ক')}</small></div>
          <button id="clear" aria-label={t('মুছুন')} onClick={() => setLog([])}><Trash2 /></button>
          <button id="close" aria-label={t('বন্ধ')} onClick={() => setOpen(false)}><X /></button>
        </div>
        <div id="log" ref={box}>
          {[hello, ...log].map((m, i) => <div key={i} className={m.me ? 'me' : ''}>{m.me ? m.text : t(m.text)}{m.links?.map((n) => <A key={n} href={all[n].url}>{t(all[n].title)}</A>)}</div>)}
        </div>
        <div id="chips">{['বই', 'সিলেবাস', 'নোটিশ', 'চাকরি', 'টেন্ডার'].map((c) => <button key={c} onClick={() => send(c)}>{t(c)}</button>)}</div>
        <form id="ask" onSubmit={(e) => { e.preventDefault(); send(text); setText(''); }}>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder={t('আপনার প্রশ্ন লিখুন')} />
          <button aria-label={t('পাঠান')}><Send /></button>
        </form>
      </div>
    </>
  );
}
