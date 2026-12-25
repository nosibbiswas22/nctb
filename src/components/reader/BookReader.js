'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Download, Maximize, Minimize } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { enDigits, formatDigits } from '@/lib/digits';
import s from './BookReader.module.css';
import c from './BookReaderControls.module.css';

/**
 * <BookReader src="/api/pdf?id=..." title="..." downloadUrl="..." previewUrl="..." />
 * src must be same-origin or allow CORS.
 */
export default function BookReader({ src, title = '', downloadUrl = src, previewUrl }) {
  const useLocale_ = useLocale();
  const t = useTranslations('ui');
  const num = (n) => formatDigits(n, useLocale_);
  const root = useRef(null);
  const host = useRef(null);
  const flip = useRef(null);
  const [status, setStatus] = useState('loading');
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(0);
  const [wide, setWide] = useState(false);
  const [goTo, setGoTo] = useState('');
  const [ratio, setRatio] = useState(1.414);
  const [full, setFull] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let task;
    setStatus('loading'); setPage(0); setTotal(0);

    (async () => {
      const pdfjs = await import('pdfjs-dist');
      pdfjs.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).toString();
      const { PageFlip } = await import('page-flip');
      task = pdfjs.getDocument({ url: src, isEvalSupported: false });
      const pdf = await task.promise;
      const first = (await pdf.getPage(1)).getViewport({ scale: 1 });
      const ratio = first.height / first.width;
      if (cancelled) return;
      setRatio(ratio);

      const leaves = Array.from({ length: pdf.numPages }, () => {
        const leaf = document.createElement('div');
        leaf.className = s.leaf;
        return leaf;
      });
      const painted = new Set();
      const paint = async (n) => {
        if (n < 0 || n >= pdf.numPages || painted.has(n)) return;
        painted.add(n);
        const p = await pdf.getPage(n + 1);
        // 1400px wide so pages stay sharp in fullscreen
        const viewport = p.getViewport({ scale: 1400 / p.getViewport({ scale: 1 }).width });
        const canvas = document.createElement('canvas');
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        await p.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
        leaves[n].replaceChildren(canvas);
      };
      const paintNear = (i) => { for (let n = i - 2; n <= i + 4; n++) paint(n).catch(() => {}); };

      host.current.replaceChildren();
      if (pdf.numPages === 1) {
        // One page: no flipbook, so no empty second page
        leaves[0].classList.add(s.single);
        leaves[0].style.aspectRatio = `1 / ${ratio}`;
        host.current.append(leaves[0]);
      } else {
        const book = document.createElement('div');
        host.current.append(book);
        leaves.forEach((leaf) => book.append(leaf));
        const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
        const pf = new PageFlip(book, {
          width: 450, height: Math.round(450 * ratio), size: 'stretch',
          // the real size limit comes from the CSS width of the stage
          minWidth: 280, maxWidth: 2000, minHeight: Math.round(280 * ratio), maxHeight: Math.round(2000 * ratio),
          showCover: true, usePortrait: true, maxShadowOpacity: 0.5,
          flippingTime: calm ? 1 : 900, mobileScrollSupport: true, swipeDistance: 20,
        });
        pf.loadFromHTML(leaves);
        flip.current = pf;
        const sync = () => {
          const i = pf.getCurrentPageIndex();
          setPage(i);
          setWide(pf.getOrientation() === 'landscape');
          paintNear(i);
        };
        pf.on('flip', sync);
        pf.on('changeOrientation', sync);
        sync();
      }
      paintNear(0);
      setTotal(pdf.numPages);
      setStatus('ready');
    })().catch(() => !cancelled && setStatus('error'));

    return () => {
      cancelled = true;
      flip.current?.destroy();
      flip.current = null;
      task?.destroy();
    };
  }, [src]);

  const jump = useCallback((n) => {
    const pf = flip.current;
    if (!pf) return;
    const i = Math.max(0, Math.min(total - 1, n));
    pf.turnToPage(i);
  }, [total]);

  const toggleFull = () => {
    if (full) {
      setFull(false);
      if (document.fullscreenElement) document.exitFullscreen();
    } else {
      setFull(true);
      // iPhone has no element fullscreen; the fixed overlay still covers the page there
      root.current.requestFullscreen?.().catch(() => {});
    }
  };

  useEffect(() => {
    const onChange = () => { if (!document.fullscreenElement) setFull(false); };
    const onKey = (e) => {
      if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      if (e.key === 'ArrowLeft') flip.current?.flipPrev();
      if (e.key === 'ArrowRight') flip.current?.flipNext();
      if (e.key === 'Escape') setFull(false);
    };
    document.addEventListener('fullscreenchange', onChange);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('fullscreenchange', onChange);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  // Ask the flipbook to measure again after the size changes
  useEffect(() => {
    const id = setTimeout(() => window.dispatchEvent(new Event('resize')), 150);
    return () => clearTimeout(id);
  }, [full]);

  const submit = (e) => {
    e.preventDefault();
    const n = parseInt(enDigits(goTo), 10);
    if (n) jump(n - 1);
    setGoTo('');
  };

  // In a two-page view the cover (and a lone back cover) sits on one half, so centre it
  const spread = wide && page > 0 && page + 1 < total;
  const shift = !wide ? 0 : page === 0 ? -25 : page === total - 1 && total % 2 === 0 ? 25 : 0;
  const atStart = page === 0;
  const atEnd = page + (spread ? 2 : 1) >= total;
  const label = spread ? `${num(page + 1)}–${num(page + 2)}` : num(page + 1);
  const button = (name, Icon, onClick, disabled, extra = '') => (
    <button type="button" className={`${c.btn} ${extra}`} aria-label={name} title={name} onClick={onClick} disabled={disabled}><Icon size={20} /></button>
  );

  return (
    <section ref={root} className={`${s.reader} ${full ? c.full : ''}`} style={{ '--ratio': ratio }} aria-label={title}>
      {status === 'loading' && <p role="status">{t('loading')}</p>}
      {status === 'error' && (
        <>
          <p role="alert">{t('loadError')}</p>
          {previewUrl && <iframe className={s.preview} src={previewUrl} title={title} />}
        </>
      )}
      <div ref={host} className={`${s.stage} ${c.stage}`} style={{ transform: `translateX(${shift}%)` }} hidden={status === 'error'} />

      {status === 'ready' && (
        <div className={c.bar}>
          {total > 1 && (
            <>
              <div className={c.group}>
                {button(t('firstPage'), ChevronsLeft, () => jump(0), atStart)}
                {button(t('prevPage'), ChevronLeft, () => flip.current.flipPrev(), atStart, c.primary)}
                <span className={s.count} aria-live="polite">{t('pageOf', { page: label, total: num(total) })}</span>
                {button(t('nextPage'), ChevronRight, () => flip.current.flipNext(), atEnd, c.primary)}
                {button(t('lastPage'), ChevronsRight, () => jump(total - 1), atEnd)}
              </div>
              <form className={c.group} onSubmit={submit}>
                <label>{t('goToPage')}
                  <input inputMode="numeric" value={goTo} onChange={(e) => setGoTo(e.target.value)} />
                </label>
                <button className={`${c.btn} ${c.primary}`}>{t('go')}</button>
              </form>
            </>
          )}
          <div className={c.group}>
            {downloadUrl && <a className={c.btn} href={downloadUrl} aria-label={t('download')} title={t('download')}><Download size={20} /></a>}
            {button(full ? t('exitFull') : t('full'), full ? Minimize : Maximize, toggleFull)}
          </div>
        </div>
      )}
      {status === 'ready' && total > 1 && <p className={`${s.hint} ${c.hint}`}>{t('readerHint')}</p>}
    </section>
  );
}
