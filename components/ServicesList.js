"use client";
import Link from "next/link";
import { useState } from "react";
import Photo from "./Photo";
import { Icon } from "./Icons";
import { CATS, SERVICES, duration, euro } from "../lib/data";

export default function ServicesList() {
  const [cat, setCat] = useState("Të gjitha");
  const [q, setQ] = useState("");
  const list = SERVICES.filter((s) =>
    (cat === "Të gjitha" || s.cat === cat) &&
    (s.name + " " + s.short + " " + s.long).toLowerCase().includes(q.trim().toLowerCase())
  );
  return (
    <>
      <div className="card" style={{ marginBottom: 18 }}>
        <div className="field" style={{ marginBottom: 12 }}>
          <label>Kërko shërbim</label>
          <input type="search" placeholder="p.sh. zbardhim, implant, ortodonci, kontroll..." value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <div className="chips scroll" style={{ marginBottom: 0 }}>
          {["Të gjitha", ...CATS].map((c) => (
            <button key={c} className={`chip ${cat === c ? "sel" : ""}`} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
      </div>
      <p className="mu" style={{ marginBottom: 12 }}>{list.length} shërbime · Çmimet e konfiguruara shfaqen qartë, për të tjera konfirmohen pas konsultës.</p>
      <div className="grid2">
        {list.map((s) => (
          <div className="card link serviceCard" key={s.id}>
            <Link href={`/sherbimet/${s.id}`} className="photo serviceShot"><Photo src={s.photo} alt={s.name} /></Link>
            <div className="body">
              <div className="spread"><h3 style={{ margin: 0 }}>{s.name}</h3></div>
              <p className="mu">{s.short}</p>
              <div className="foot">
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap", fontSize: ".82rem", color: "var(--mu)" }}>
                  <span><Icon name="clock" size={14} /> {duration(s.min)}</span>
                  <span className="price">{euro(s.price)}</span>
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  <Link href={`/sherbimet/${s.id}`} className="btn alt small">Detajet</Link>
                  <Link href={`/rezervo?s=${s.id}`} className="btn teal small">Rezervo tani</Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {!list.length && <div className="empty">Nuk u gjet asnjë shërbim për këtë kërkim.</div>}
    </>
  );
}
