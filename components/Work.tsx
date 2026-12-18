import { projects } from "@/lib/data";
import Reveal from "./Reveal";

export default function Work() {
  return (
    <div className="cases">
      {projects.map((p, i) => (
        <Reveal key={p.id}>
          <article className="case" id={`case-${p.id}`}>
            <header className="case-h">
              <span className="case-n">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <p className="case-who">{p.who}</p>
                <h3>{p.name}</h3>
              </div>
              <span className={`badge ${p.status.toLowerCase().includes("live") ? "live" : ""}`}>{p.status}</span>
            </header>
            <div className="case-grid">
              <div className="cg prob">
                <span>The problem</span>
                <p>{p.problem}</p>
              </div>
              <div className="cg built">
                <span>What I built</span>
                <p>{p.built}</p>
              </div>
              <div className="cg res">
                <span>What changed</span>
                <ul className="ticks">{p.results.map((r) => <li key={r}>{r}</li>)}</ul>
              </div>
            </div>
            <footer className="case-f">
              <details>
                <summary>Under the hood</summary>
                <div className="chips">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
              </details>
              {p.link && <a href={`https://${p.link}`} target="_blank" rel="noreferrer">Visit {p.link} ↗</a>}
            </footer>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
