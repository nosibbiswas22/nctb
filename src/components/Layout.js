"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Breadcrumbs from "./Breadcrumbs";
import {
  ArrowUp,
  BookOpen,
  GraduationCap,
  House,
  Landmark,
  Bell,
  Phone,
} from "lucide-react";
import { usePrefs } from "./Providers";
import { A } from "./SmartLink";

const nav = [
  ["হোম", "/", House],
  ["পাঠ্যপুস্তক", "/books", BookOpen],
  ["শিক্ষাক্রম", "/curriculum", GraduationCap],
  ["নোটিশ", "/notices", Bell],
  ["এনসিটিবি", "/about", Landmark],
  ["যোগাযোগ", "/contact", Phone],
];
const logo = "https://nctb.gov.bd/site-assets/images/logo.png";

export function Header() {
  const { t, lang, dark, size, update } = usePrefs();
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);
  const zoom = (d) => update({ size: Math.min(130, Math.max(90, size + d)) });
  return (
    <>
      <div className="top">
        <div className="wrap">
          <span>{t("গণপ্রজাতন্ত্রী বাংলাদেশ সরকার")}</span>
          <span>
            <button onClick={() => zoom(-10)}>{t("অ−")}</button>
            <button onClick={() => zoom(10)}>{t("অ+")}</button>
            <button
              id="lang"
              onClick={() => update({ lang: lang === "bn" ? "en" : "bn" })}
            >
              {lang === "bn" ? "English" : "বাংলা"}
            </button>
            <button id="theme" onClick={() => update({ dark: !dark })}>
              {t("রং বদল")}
            </button>
          </span>
        </div>
      </div>
      <header className="head">
        <div className="wrap">
          <A className="brand" href="/">
            <img src={logo} alt="" />
            {t("জাতীয় শিক্ষাক্রম ও")}
            <br />
            {t("পাঠ্যপুস্তক বোর্ড")}
          </A>
          <button
            id="menu"
            aria-expanded={open}
            aria-label={t("মেনু")}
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
                {t(label)}
              </A>
            ))}
          </nav>
        </div>
      </header>
    </>
  );
}

export function Footer() {
  const { t } = usePrefs();
  const col = (title, links) => (
    <div>
      <h3>{t(title)}</h3>
      {links.map(([label, href]) => (
        <A key={href} href={href}>
          {t(label)}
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
      <div className="wrap cols">
        {col("দ্রুত লিংক", [
          ["পাঠ্যপুস্তক", "/books"],
          ["নোটিশ", "/notices"],
          ["এনসিটিবি সম্পর্কে", "/about"],
        ])}
        {col("জরুরি নম্বর:", [
          ["সরকারি তথ্য ৩৩৩", "tel:333"],
          ["জরুরি সেবা ৯৯৯", "tel:999"],
          ["ফায়ার সার্ভিস ১০২", "tel:102"],
          ["সব জরুরি নম্বর দেখুন", "/emergency"],
        ])}
        {col("পরিকল্পনা এবং বাস্তবায়ন", [
          ["ওয়েব মেইল", "https://mail.nctb.gov.bd"],
        ])}
      </div>
      <div className="wrap tech">
        <strong>{t("কারিগরি সহায়তা")}</strong>
        <img
          src="https://nctb.gov.bd/site-assets/images/technical-support.svg"
          alt=""
        />
      </div>
      <div className="wrap copy">
        <span>
          © ২০২৬ {t("জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ড (এনসিটিবি)")}।{" "}
          {t("সর্বস্বত্ব সংরক্ষিত")}
        </span>
        <a className="up" href="#" aria-label={t("ওপরে যান")}>
          <ArrowUp />
        </a>
      </div>
    </footer>
  );
}

export function PageShell({ title, intro, crumb = true, children }) {
  const { t, size } = usePrefs();
  return (
    <main style={{ zoom: size / 100 }}>
      <div className="hero">
        <div className="wrap">
          <h1>{t(title)}</h1>
          {intro && <p>{t(intro)}</p>}
        </div>
      </div>
      {crumb && <Breadcrumbs title={title} />}
      {children}
    </main>
  );
}
