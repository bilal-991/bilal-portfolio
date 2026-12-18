"use client";
import { useState } from "react";
import { pains, projects } from "@/lib/data";

export default function Pains() {
  const [id, setId] = useState(pains[0].id);
  const p = pains.find((x) => x.id === id)!;
  const proof = projects.find((x) => x.id === p.proof)!;

  return (
    <div className="pains">
      <ul className="pain-list" role="tablist" aria-label="Common business problems">
        {pains.map((x, i) => (
          <li key={x.id}>
            <button role="tab" aria-selected={x.id === id} className={x.id === id ? "on" : ""} onClick={() => setId(x.id)}>
              <span className="pn">{String(i + 1).padStart(2, "0")}</span>
              <span>{x.pain}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="fix" role="tabpanel" key={p.id}>
        <p className="fix-cost">{p.cost}</p>
        <span className="fix-tag">The fix</span>
        <h3>{p.fix}</h3>
        <ul className="ticks">{p.gets.map((g) => <li key={g}>{g}</li>)}</ul>
        <a className="fix-proof" href={`#case-${proof.id}`}>
          <span>Built &amp; running</span>
          <b>{proof.name}</b>
          <i>see the case study →</i>
        </a>
      </div>
    </div>
  );
}
