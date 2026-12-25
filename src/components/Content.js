"use client";
import { createElement, Fragment, useRef, useState } from "react";
import { linkGroups } from "@/data/site";
import { usePrefs } from "./Providers";
import { A, LinkGrid } from "./SmartLink";
import Notices from "./Notices";
import BookReader from "./BookReader";
import { ClassBooks } from "./Books";

function FeedbackForm({ children, ...props }) {
  const dialog = useRef(null);
  const { t } = usePrefs();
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
        <h2>{t("ফরম যাচাই সম্পন্ন")}</h2>
        <p>
          ধন্যবাদ, {name}। এটি প্রদর্শনী সংস্করণ, তাই বার্তাটি কোনো দপ্তরে
          পাঠানো হয়নি।
        </p>
        <button className="ask-send" onClick={() => dialog.current.close()}>
          {t("ঠিক আছে")}
        </button>
      </dialog>
    </>
  );
}

// Turns the page objects in src/data/pages.js into React elements
export default function Content({ nodes = [] }) {
  const { t } = usePrefs();
  return nodes.map((node, i) => {
    if (typeof node === "string") return <Fragment key={i}>{t(node)}</Fragment>;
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
          {t(text)}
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
    if (attrs.placeholder) attrs.placeholder = t(attrs.placeholder);
    return createElement(tag, attrs, inner);
  });
}