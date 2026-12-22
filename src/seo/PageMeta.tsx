import { useEffect } from "react";

type Props = {
  title: string;
  description?: string;
  favicon?: string;
  /** Keep this page out of search results (e.g. the 404 page). */
  noindex?: boolean;
};

export default function PageMeta({ title, description, favicon, noindex }: Props) {
  useEffect(() => {
    if (!favicon) return;
    const link: HTMLLinkElement =
      document.querySelector('link[rel="shortcut icon"]') ??
      document.querySelector('link[rel="icon"]') ??
      (() => {
        const el = document.createElement("link");
        el.rel = "shortcut icon";
        document.head.appendChild(el);
        return el;
      })();
    const prev = link.href;
    link.type = "image/png";
    link.href = favicon;
    return () => {
      link.href = prev;
    };
  }, [favicon]);

  // Update the one description tag from index.html (also what link previews read) instead of
  // adding a second one; restore it when the page unmounts.
  useEffect(() => {
    if (!description) return;
    const tag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!tag) return;
    const prev = tag.content;
    tag.content = description;
    return () => {
      tag.content = prev;
    };
  }, [description]);

  return (
    <>
      <title>{title}</title>
      {noindex ? <meta name="robots" content="noindex" /> : null}
    </>
  );
}
