import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Pains from "@/components/Pains";
import Work from "@/components/Work";
import Reveal from "@/components/Reveal";
import Chatbot from "@/components/Chatbot";
import { faqs, log, other, profile, services, stack, steps, waLink } from "@/lib/data";

function Head({ k, title, sub }: { k: string; title: React.ReactNode; sub?: string }) {
  return (
    <Reveal>
      <header className="sh">
        <span className="kick">{k}</span>
        <h2>{title}</h2>
        {sub && <p>{sub}</p>}
      </header>
    </Reveal>
  );
}

export default function Page() {
  return (
    <>
      <Nav />
      <Chatbot />
      <main>
        <Hero />

        <section id="problems" className="sec dark">
          <div className="wrap">
            <Head k="Sound familiar?" title={<>The problems I <em>make go away</em>.</>} sub="Pick the one that hurts most. Each fix below is something I've already built and shipped for a real business." />
            <Reveal><Pains /></Reveal>
          </div>
        </section>

        <section id="services" className="sec wrap">
          <Head k="What I can build for you" title={<>One developer, <em>the whole job</em>.</>} sub="From the first conversation to the app in your customers' hands: design, backend, mobile, AI and launch." />
          <div className="svc">
            {services.map((s, i) => (
              <Reveal key={s.t} delay={(i % 3) * 70}>
                <div className="svc-c">
                  <span className="svc-n">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                  <p className="svc-fit"><b>Good fit if:</b> {s.fit}</p>
                </div>
              </Reveal>
            ))}
            <Reveal delay={140}>
              <a className="svc-c svc-cta" href="#contact">
                <h3>Not sure what you need?</h3>
                <p>Describe the problem. I&apos;ll tell you honestly whether software is the answer, and what the simplest fix looks like.</p>
                <span className="btn solid sm">Ask me →</span>
              </a>
            </Reveal>
          </div>
        </section>

        <section id="work" className="sec wrap">
          <Head k="Case studies" title={<>Real problems, <em>real software</em>, in use today.</>} sub="Each one started with a business owner describing a headache." />
          <Work />

          <Reveal>
            <div className="more">
              <h3>Also built</h3>
              <ul>
                {other.map((o) => (
                  <li key={o.n}>
                    <b>{o.n}</b>
                    <span>{o.d}</span>
                    {o.l && <a href={`https://${o.l}`} target="_blank" rel="noreferrer">{o.l} ↗</a>}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </section>

        <section id="process" className="sec wrap">
          <Head k="How we'd work together" title={<>Simple, clear, <em>no jargon</em>.</>} />
          <ol className="steps">
            {steps.map((s, i) => (
              <Reveal key={s.t} delay={i * 80}>
                <li>
                  <span className="step-n">{i + 1}</span>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </section>

        <section id="about" className="sec wrap">
          <div className="about">
            <Reveal>
              <div className="about-copy">
                <span className="kick">About me</span>
                <h2>I care about one thing: <em>does it work for your business?</em></h2>
                <p>
                  I&apos;m {profile.name}, a full-stack developer with a degree in Information Technology. Since 2024 I&apos;ve been building
                  products for clients, from POS systems and online-store tools to video platforms and AI agents.
                </p>
                <p>
                  I use modern AI tools to move fast, but the thinking, the architecture and the responsibility stay with me.
                  You get one person who understands the whole system, start to finish.
                </p>
                <a className="btn ghost" href="/Muhammad_Bilal_CV.pdf" download="Muhammad_Bilal_CV.pdf">Download my CV ↓</a>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="about-side">
                <ol className="tl">
                  {log.map((l) => (
                    <li key={l.title}>
                      <span>{l.date}</span>
                      <b>{l.title}</b>
                      <p>{l.d}</p>
                    </li>
                  ))}
                </ol>
                <details className="tech">
                  <summary>For the technical folks: my toolkit</summary>
                  {stack.map((s) => (
                    <div key={s.g} className="tech-g">
                      <small>{s.g}</small>
                      <div className="chips">{s.items.map((x) => <span key={x}>{x}</span>)}</div>
                    </div>
                  ))}
                </details>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="faq" className="sec wrap">
          <Head k="Questions" title={<>Things people <em>usually ask</em>.</>} />
          <div className="faq">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={(i % 2) * 60}>
                <details>
                  <summary>{f.q}<i aria-hidden>+</i></summary>
                  <p>{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="contact" className="sec wrap">
          <Reveal>
            <div className="contact">
              <span className="kick">Let&apos;s talk</span>
              <h2>What&apos;s the one task you wish your business <em>did by itself</em>?</h2>
              <p>Tell me about it in a message. I&apos;ll reply with how I&apos;d approach it, in plain English. No obligation.</p>
              <div className="contact-btns">
                <a className="btn wa" href={waLink} target="_blank" rel="noreferrer"><span className="wdot" />WhatsApp me</a>
                <a className="btn solid" href={`mailto:${profile.email}?subject=Project%20enquiry`}>Email {profile.email}</a>
              </div>
              <p className="contact-alt">Prefer to ask a few questions first? Try the assistant in the corner. It knows all about my work.</p>
            </div>
          </Reveal>
        </section>

        <footer className="foot wrap">
          <span>© 2026 {profile.name}</span>
          <span>Custom software, apps &amp; AI for growing businesses</span>
        </footer>
      </main>
    </>
  );
}
