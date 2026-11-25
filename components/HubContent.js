import Link from "next/link";
import { ChevronDown, ArrowRight } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { getHub } from "@/lib/content/hubs";
import { getTool } from "@/lib/tools";
import { getGame } from "@/lib/games";

/** Intro text, a task-based "which tool do I need?" guide and FAQs for hub pages (categories, all tools, games). */
export default function HubContent({ id, title, games = false }) {
  const hub = getHub(id);
  if (!hub) return null;
  const find = games ? getGame : getTool;
  const base = games ? "/games/" : "/tools/";
  const guide = hub.guide.filter(([, slug]) => find(slug));
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: hub.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
        }}
      />
      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="info-grid">
          <div className="info-card">
            <h2>About {title}</h2>
            {hub.intro.map((p) => <p key={p.slice(0, 40)} style={{ color: "var(--text-2)", lineHeight: 1.7, marginTop: 10 }}>{p}</p>)}
          </div>
          <div className="info-card">
            <h2>{games ? "What should I play?" : "Which tool do I need?"}</h2>
            <ul style={{ listStyle: "none", padding: 0, margin: "10px 0 0", display: "grid", gap: 10 }}>
              {guide.map(([task, slug]) => (
                <li key={slug + task} style={{ lineHeight: 1.5 }}>
                  <span style={{ color: "var(--text-2)" }}>{task}</span>{" "}
                  <Link href={`${base}${slug}/`} style={{ fontWeight: 700, whiteSpace: "nowrap" }}>
                    {find(slug).name} <ArrowRight size={14} style={{ display: "inline", verticalAlign: "-2px" }} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="section-head">
          <span className="eyebrow">FAQ</span>
          <h2>{title} — questions, answered</h2>
        </div>
        <div className="faq">
          {hub.faq.map(([q, a], i) => (
            <details key={q} open={i === 0}>
              <summary>{q} <ChevronDown size={18} /></summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
