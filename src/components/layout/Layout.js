"use client";
import useContentText from '@/i18n/useContentText';
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useState } from "react";
import { usePathname, useRouter } from '@/i18n/navigation';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import {
  ArrowUp,
  BookOpen,
  GraduationCap,
  House,
  Landmark,
  Bell,
  Phone,
} from "lucide-react";
import { usePrefs } from '@/components/common/Providers';
import { A } from '@/components/common/SmartLink';

const nav = [
  ['home', '/', House],
  ['books', '/books', BookOpen],
  ['curriculum', '/curriculum', GraduationCap],
  ['notices', '/notices', Bell],
  ['about', '/about', Landmark],
  ['contact', '/contact', Phone],
];
const logo = "https://nctb.gov.bd/site-assets/images/logo.png";

export function Header() {
  const tn = useTranslations('nav');
  const router = useRouter();
  const { lang, dark, size, update } = usePrefs();
  const t = useTranslations('ui');
  const tc = useContentText();
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);
  const zoom = (d) => update({ size: Math.min(130, Math.max(90, size + d)) });
  return (
    <>
      <div className="top">
        <div className="wrap">
          <span>{t('governmentOfThePeoplesRepublic')}</span>
          <span>
            <button onClick={() => zoom(-10)}>{t('a')}</button>
            <button onClick={() => zoom(10)}>{t('a2')}</button>
            <button
              id="lang"
              onClick={() => router.replace(path + window.location.search, { locale: lang === 'bn' ? 'en' : 'bn' })}
            >
              {lang === "bn" ? "English" : "বাংলা"}
            </button>
            <button id="theme" onClick={() => update({ dark: !dark })}>
              {t('theme')}
            </button>
          </span>
        </div>
      </div>
      <header className="head">
        <div className="wrap">
          <A className="brand" href="/">
            <img src={logo} alt="" />
            {t('nationalCurriculumAnd')}
            <br />
            {t('textbookBoard')}
          </A>
          <button
            id="menu"
            aria-expanded={open}
            aria-label={t('menu')}
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
            <span />
          </button>
          <nav className={open ? "open" : ""}>
            {nav.map(([label, href, Icon]) => (
              <A
                key={href}
                href={href}
                aria-current={path === href ? "page" : undefined}
              >
                <Icon />
                {tn(label)}
              </A>
            ))}
          </nav>
        </div>
      </header>
    </>
  );
}

export function Footer() {
  const t = useTranslations('ui');
  const locale = useLocale();
  // Each label is written as [Bangla, English]
  const pick = ([bangla, english]) => (locale === 'en' ? english : bangla);
  const name = pick(['জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ড (এনসিটিবি)', 'National Curriculum and Textbook Board (NCTB)']);

  const col = (title, links) => (
    <div>
      <h3>{pick(title)}</h3>
      {links.map(([label, href]) => (
        <A key={href} href={href} {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}>
          {pick(label)}
        </A>
      ))}
    </div>
  );

  return (
    <footer id="contact">
      <div className="scene">
        <img className="trees" src="/images/trees.webp" alt="" />
        <img className="minar" src="/images/minar.webp" alt="শহিদ মিনার" />
      </div>

      <div className="wrap cols" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
        {col(['দ্রুত লিংক', 'Quick links'], [
          [['পাঠ্যপুস্তক', 'Textbooks'], '/books'],
          [['শিক্ষাক্রম', 'Curriculum'], '/curriculum'],
          [['নোটিশ', 'Notices'], '/notices'],
          [['কর্মকর্তাবৃন্দ', 'Officers'], '/officers'],
          [['এনসিটিবি সম্পর্কে', 'About NCTB'], '/about'],
          [['যোগাযোগ', 'Contact'], '/contact'],
        ])}
        {col(['গুরুত্বপূর্ণ সংযোগ', 'Important links'], [
          [['শিক্ষা মন্ত্রণালয় (MoEdu)', 'Ministry of Education (MoEdu)'], 'https://moedu.gov.bd/'],
          [['প্রাথমিক শিক্ষা অধিদপ্তর (DPE)', 'Directorate of Primary Education (DPE)'], 'https://dpe.gov.bd/'],
          [['মাধ্যমিক ও উচ্চশিক্ষা অধিদপ্তর', 'Directorate of Secondary and Higher Education'], 'https://dshe.gov.bd/'],
          [['জাতীয় তথ্য বাতায়ন', 'National Portal'], 'https://bangladesh.gov.bd/'],
        ])}
        {col(['জরুরি নম্বর', 'Emergency numbers'], [
          [['সরকারি তথ্য ৩৩৩', 'Government information 333'], 'tel:333'],
          [['জরুরি সেবা ৯৯৯', 'National emergency 999'], 'tel:999'],
          [['ফায়ার সার্ভিস ১০২', 'Fire service 102'], 'tel:102'],
          [['সব জরুরি নম্বর দেখুন', 'See all emergency numbers'], '/emergency'],
        ])}
        <div>
          <h3>{pick(['পরিকল্পনা এবং বাস্তবায়ন', 'Planning and implementation'])}</h3>
          <p>{pick(['মন্ত্রিপরিষদ বিভাগ, এটুআই, বিসিসি, ডিওআইসিটি ও বেসিস।', 'Cabinet Division, a2i, BCC, DoICT and BASIS.'])}</p>
        </div>
      </div>
        
      <div
        className="wrap"
        style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16, paddingTop: 20 }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <img src="https://nctb.ihealthscreen.org/assets/img/logo-nctb.png" alt="" width={56} height={56} style={{ objectFit: 'contain' }} />
          <strong>{name}</strong>
        </div>
        <div className="tech" style={{ margin: 0 }}>
          <strong>{t('technicalSupport')}</strong>
          <img src="https://nctb.gov.bd/site-assets/images/technical-support.svg" alt="" />
        </div>
      </div>
      <div className="wrap copy">
        <span>
          © {pick(['২০২৬', '2026'])} {name}{pick(['।', '.'])} {t('allRightsReserved')}
        </span>
        <a className="up" href="#" aria-label={t('backToTop')}>
          <ArrowUp />
        </a>
      </div>
    </footer>
  );
}

export function PageShell({ title, intro, crumb = true, children }) {
  const { size } = usePrefs();
  const t = useTranslations('ui');
  const tc = useContentText();
  return (
    <main style={{ zoom: size / 100 }}>
      <div className="hero">
        <div className="wrap">
          <h1>{tc(title)}</h1>
          {intro && <p>{tc(intro)}</p>}
        </div>
      </div>
      {crumb && <Breadcrumbs title={title} />}
      {children}
    </main>
  );
}
