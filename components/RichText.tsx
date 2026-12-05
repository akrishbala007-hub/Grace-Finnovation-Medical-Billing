import Link from "next/link";
import { Fragment } from "react";
import type { Block } from "@/lib/blog";

/** Renders [label](href) links and **bold** inside a plain string. */
export function Inline({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) => {
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const [, label, href] = link;
          return href.startsWith("/") ? (
            <Link key={i} href={href}>{label}</Link>
          ) : (
            <a key={i} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
          );
        }
        const bold = part.match(/^\*\*([^*]+)\*\*$/);
        if (bold) return <strong key={i}>{bold[1]}</strong>;
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

export function RichText({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.type) {
          case "p":
            return <p key={i}><Inline text={b.text} /></p>;
          case "h2":
            return <h2 key={i}>{b.text}</h2>;
          case "h3":
            return <h3 key={i}>{b.text}</h3>;
          case "ul":
            return <ul key={i}>{b.items.map((t) => <li key={t}><Inline text={t} /></li>)}</ul>;
          case "ol":
            return <ol key={i}>{b.items.map((t) => <li key={t}><Inline text={t} /></li>)}</ol>;
          case "note":
            return <p key={i} className="rounded-xl border-l-4 border-gold bg-gold-soft px-5 py-4 text-ink"><Inline text={b.text} /></p>;
          case "table":
            return (
              <div key={i} className="overflow-x-auto rounded-xl border border-line">
                <table>
                  <thead><tr>{b.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                  <tbody>
                    {b.rows.map((r) => (
                      <tr key={r[0]}>{r.map((c, j) => <td key={j}><Inline text={c} /></td>)}</tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
        }
      })}
    </>
  );
}
