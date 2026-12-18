"use client";
import { useEffect, useState } from "react";

const links = [
  { id: "problems", l: "Problems I solve" },
  { id: "services", l: "Services" },
  { id: "work", l: "Work" },
  { id: "process", l: "How it works" },
  { id: "faq", l: "FAQ" },
];

export default function Nav() {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const s = () => setScrolled(window.scrollY > 12);
    const k = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    s();
    window.addEventListener("scroll", s, { passive: true });
    window.addEventListener("keydown", k);
    return () => { window.removeEventListener("scroll", s); window.removeEventListener("keydown", k); };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menu]);

  return (
    <header className={`nav ${scrolled ? "sc" : ""} ${menu ? "open" : ""}`}>
      <div className="nav-in">
        <a href="#top" className="brand" onClick={() => setMenu(false)}>
          <span className="mk">B</span>Bilal<span className="dim">.builds</span>
        </a>
        <nav id="mnav" className="links">
          {links.map((x) => <a key={x.id} href={`#${x.id}`} onClick={() => setMenu(false)}>{x.l}</a>)}
          <a href="/Muhammad_Bilal_CV.pdf" download="Muhammad_Bilal_CV.pdf" className="cv" onClick={() => setMenu(false)}>Download CV</a>
        </nav>
        <a href="#contact" className="btn solid sm navcta">Let&apos;s talk</a>
        <button className="burger" onClick={() => setMenu((m) => !m)} aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} aria-controls="mnav">
          <i /><i />
        </button>
      </div>
    </header>
  );
}
