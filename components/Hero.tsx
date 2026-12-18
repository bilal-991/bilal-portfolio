"use client";
import { useEffect, useState } from "react";
import { waLink } from "@/lib/data";

type Step = { who: "c" | "ai" | "toast"; t: string };

const convo: Step[] = [
  { who: "c", t: "Hi! Is the double room near the station still free next month?" },
  { who: "ai", t: "Hi! Yes, it's available from the 1st, bills included. Would you like to book a viewing?" },
  { who: "c", t: "Yes please, Saturday morning works. I'm Sara." },
  { who: "ai", t: "Lovely, Sara. Saturday 10am is pencilled in. The team will confirm on WhatsApp shortly ✓" },
  { who: "toast", t: "New lead sent to the owner's WhatsApp" },
];

export default function Hero() {
  const [n, setN] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(convo.length); return; }
    let i = 0;
    let id: ReturnType<typeof setTimeout>;
    const tick = () => {
      i = i >= convo.length ? 0 : i + 1;
      setN(i);
      id = setTimeout(tick, i === convo.length ? 5200 : i === 0 ? 600 : 1500);
    };
    id = setTimeout(tick, 900);
    return () => clearTimeout(id);
  }, []);

  const typing = n < convo.length && n > 0 && convo[n]?.who === "ai";

  return (
    <section id="top" className="hero wrap">
      <div className="hero-copy">
        <p className="eyebrow"><span className="pulse" /> Available for new projects</p>
        <h1>
          Software that takes the <em>busywork</em> off your plate.
        </h1>
        <p className="lede">
          I&apos;m Bilal, a full-stack developer. I build custom business tools, mobile apps and AI assistants that
          answer your customers, keep your systems in sync and do the repetitive work, so your team doesn&apos;t have to.
        </p>
        <div className="cta">
          <a className="btn solid" href="#contact">Tell me your problem →</a>
          <a className="btn ghost" href="#work">See real projects</a>
        </div>
        <ul className="proof">
          <li><b>6+</b><span>products built &amp; shipped</span></li>
          <li><b>24/7</b><span>AI agents answering customers</span></li>
          <li><b>Web · Mobile · AI</b><span>one person, end to end</span></li>
        </ul>
      </div>

      <div className="hero-demo" aria-label="Example of an AI assistant answering a customer">
        <div className="phone">
          <div className="ph-h">
            <span className="ph-av">R</span>
            <div><b>Rooms &amp; Co.</b><small><i /> replies instantly</small></div>
            <span className="ph-time">11:42 PM</span>
          </div>
          <div className="ph-b">
            {convo.slice(0, n).map((s, i) =>
              s.who === "toast"
                ? <div key={i} className="toast">⚡ {s.t}</div>
                : <div key={i} className={`bub ${s.who}`}>{s.t}</div>
            )}
            {typing && <div className="bub ai"><span className="cb-typing"><i /><i /><i /></span></div>}
          </div>
        </div>
        <p className="demo-cap">
          <span>Example</span> An AI assistant like the one I built for a property-rental business. It answers from live data and passes every lead to the owner, at any hour.
        </p>
        <a className="demo-wa" href={waLink} target="_blank" rel="noreferrer">Want one for your business? WhatsApp me ↗</a>
      </div>
    </section>
  );
}
