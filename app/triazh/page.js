"use client";
import Link from "next/link";
import { useState } from "react";
import { CLINIC } from "../../lib/data";

const Q = [
  { k: "pain", t: "Sa e fortë është dhimbja?", o: [["low", "Pak ose e lehtë"], ["high", "E fortë"], ["max", "E padurueshme"]] },
  { k: "swell", t: "Ke fryrje të fytyrës, nofullës ose qafës?", o: [["no", "Jo"], ["yes", "Po"]] },
  { k: "breath", t: "Ke ethe, vështirësi në gëlltitje ose në frymëmarrje?", o: [["no", "Jo"], ["yes", "Po"]] },
  { k: "injury", t: "Ke pasur goditje ose dhëmb të thyer?", o: [["no", "Jo"], ["yes", "Po"]] },
  { k: "dur", t: "Prej sa kohësh e ke problemin?", o: [["today", "Që sot"], ["days", "Disa ditë"], ["week", "Më shumë se një javë"]] },
];

function result(a) {
  if (a.breath === "yes")
    return { lvl: "red", title: "Urgjencë: thirr 112 ose shko në emergjencë", text: "Ethet me vështirësi në gëlltitje ose në frymëmarrje mund të jenë të rrezikshme. Mos pritni për një termin." };
  if (a.swell === "yes" || a.pain === "max" || a.injury === "yes")
    return { lvl: "orange", title: "Thirr klinikën sot", text: "Kërko një termin urgjent brenda ditës. Nëse fryrja përhapet shpejt, shko në emergjencë." };
  if (a.pain === "high" || a.dur === "week")
    return { lvl: "yellow", title: "Rezervo brenda 1–2 ditësh", text: "Nuk duket urgjente, por nuk duhet shtyrë shumë. Mund të rezervosh online." };
  return { lvl: "green", title: "Rezervo një kontroll të zakonshëm", text: "Gjendja duket e qetë. Një kontroll i rregullt është mjaftueshëm." };
}

export default function Triazh() {
  const [step, setStep] = useState(0);
  const [a, setA] = useState({});
  const done = step >= Q.length;
  const r = done ? result(a) : null;
  const tel = `tel:${CLINIC.phone.replace(/\s/g, "")}`;

  return (
    <>
      <h1 className="h1">Triazh i shpejtë 🩺</h1>
      <p className="mu">Disa pyetje për të kuptuar sa urgjent është problemi. Nuk zëvendëson mjekun.</p>

      {!done ? (
        <div className="card">
          <p className="mu">Pyetja {step + 1} nga {Q.length}</p>
          <div className="bar"><i style={{ width: `${(step / Q.length) * 100}%` }} /></div>
          <h2>{Q[step].t}</h2>
          {Q[step].o.map(([v, l]) => (
            <button key={v} className="opt" onClick={() => { setA({ ...a, [Q[step].k]: v }); setStep(step + 1); }}>{l}</button>
          ))}
          {step > 0 && <button className="btn ghost small" onClick={() => setStep(step - 1)}>← Kthehu</button>}
        </div>
      ) : (
        <div className={`card res ${r.lvl}`}>
          <h2 style={{ marginTop: 0 }}>{r.title}</h2>
          <p>{r.text}</p>
          {(r.lvl === "red" || r.lvl === "orange") && <a className="btn" href={r.lvl === "red" ? "tel:112" : tel}>📞 {r.lvl === "red" ? "Thirr 112" : `Thirr ${CLINIC.phone}`}</a>}
          {r.lvl !== "red" && <Link className="btn teal" href={r.lvl === "green" ? "/rezervo?s=s1" : "/rezervo?s=s2"}>{r.lvl === "green" ? "Rezervo kontroll" : "Rezervo termin"}</Link>}
          <button className="btn ghost small" onClick={() => { setStep(0); setA({}); }}>Fillo përsëri</button>
        </div>
      )}
    </>
  );
}
