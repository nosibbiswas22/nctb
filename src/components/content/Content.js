"use client";
import useContentText from '@/i18n/useContentText';
import { useTranslations } from 'next-intl';
import { createElement, Fragment, useRef, useState } from "react";
import { useSiteData } from '@/components/common/SiteData';
import { usePrefs } from '@/components/common/Providers';
import { A, LinkGrid } from '@/components/common/SmartLink';
import Notices from '@/components/notices/Notices';
import BookReader from '@/components/reader/BookReader';
import { ClassBooks } from '@/components/books/Books';

function FeedbackForm({ children, ...props }) {
  const dialog = useRef(null);
  const t = useTranslations('ui');
  const tc = useContentText();
  const [name, setName] = useState("");
  const submit = (e) => {
    e.preventDefault();
    setName(new FormData(e.currentTarget).get("name"));
    dialog.current.showModal();
  };
  return (
    <>
      <form {...props} onSubmit={submit}>
        {children}
      </form>
      <dialog id="done" ref={dialog}>
        <h2>{t('textSmaller8')}</h2>
        <p>{t('feedbackThanks', { name })}</p>
        <button className="ask-send" onClick={() => dialog.current.close()}>
          {t('textSmaller9')}
        </button>
      </dialog>
    </>
  );
}

// Turns the page objects in src/data/pages.js into React elements
export default function Content({ nodes = [] }) {
  const { linkGroups } = useSiteData();
  const t = useTranslations('ui');
  const tc = useContentText();
  return nodes.map((node, i) => {
    if (typeof node === "string") return <Fragment key={i}>{tc(node)}</Fragment>;
    const { tag, props = {}, children } = node;
    const id = props.id;
    if (tag === "dialog" || tag === "script") return null;
    if (tag === "i") return null;
    if (props["data-group"] !== undefined)
      return <LinkGrid key={i} links={linkGroups[props["data-group"]].links} />;
    if (props["data-books"])
      return <ClassBooks key={i} list={props["data-books"]} />;
    if (props.className === "obar") return null;
    if (id === "nq" || props.className === "search") return null;
    if (id === "tabs") return <Notices key={i} searchable />;
    if (id === "list") return null;

    if (props["data-pdf"])
      return (
        <BookReader
          key={i}
          src={`/api/pdf?src=${encodeURIComponent(props["data-pdf"])}`}
          downloadUrl={props["data-pdf"]}
        />
      );

    if (tag === "option") {
      const text = (children || []).join("").trim();
      return (
        <option key={i} {...props} value={props.value ?? text}>
          {tc(text)}
        </option>
      );
    }

    const inner = children && <Content nodes={children} />;
    if (id === "fb")
      return (
        <FeedbackForm key={i} {...props}>
          {inner}
        </FeedbackForm>
      );
    if (tag === "a")
      return (
        <A key={i} {...props}>
          {inner}
        </A>
      );

    const attrs = { ...props, key: i };
    // React wants strokeWidth, not stroke-width (aria-* and data-* stay as they are)
    Object.keys(attrs).forEach((name) => {
      if (!name.includes("-") || /^(aria|data)-/.test(name)) return;
      const camel = name.replace(/-([a-z])/g, (_, letter) =>
        letter.toUpperCase(),
      );
      attrs[camel] = attrs[name];
      delete attrs[name];
    });
    if (tag === "input" && "value" in attrs) {
      attrs.defaultValue = attrs.value;
      delete attrs.value;
    }
    if (attrs.className?.includes("ask-mina"))
      attrs.onClick = () => window.dispatchEvent(new Event("open-mina"));
    if (attrs.placeholder) attrs.placeholder = tc(attrs.placeholder);
    return createElement(tag, attrs, inner);
  });
}
