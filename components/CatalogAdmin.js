"use client";
import { useState } from "react";
import Photo from "./Photo";
import { CATS, DOCTORS, SERVICES, WEEK, duration, euro } from "../lib/data";
import { api } from "../lib/useAppointments";

const FIELDS = {
  doctor: [
    ["name", "Emri i plotë"], ["role", "Specializimi"], ["years", "Vite përvojë", "number"],
    ["langs", "Gjuhët"], ["photo", "URL e fotos"], ["bio", "Biografia"],
  ],
  service: [
    ["name", "Emri i shërbimit"], ["price", "Çmimi (€) — lëre bosh nëse sipas konsultës", "number"],
    ["min", "Kohëzgjatja (min) — lëre bosh nëse sipas rastit", "number"],
    ["photo", "URL e fotos"], ["short", "Përshkrim i shkurtër"], ["long", "Përshkrim i plotë"], ["tip", "Këshillë"],
  ],
};

export default function CatalogAdmin({ kind, title }) {
  const [f, setF] = useState(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const send = async (body) => {
    setBusy(true); setErr("");
    try { await api("/api/catalog", "POST", { kind, ...body }); window.location.reload(); }
    catch (e) { setErr(e.message); setBusy(false); }
  };
  const key = kind === "doctor" ? "days" : "docs";
  const options = kind === "doctor" ? WEEK.map((w) => [w.d, w.n]) : DOCTORS.map((d) => [d.id, d.name]);
  const list = kind === "doctor" ? DOCTORS : SERVICES;

  return (
    <>
      <div className="moduleTitle"><h2>{title}</h2><button className="btn small" onClick={() => { setErr(""); setF({ [key]: [], cat: CATS[0], docs: ["d1"] }); }}>+ Shto</button></div>
      {err && <p className="err" role="alert">{err}</p>}
      <div style={{ display: "grid", gap: 8 }}>
        {list.map((x) => (
          <div className="spread" key={x.id} style={{ padding: "10px 12px", border: "1px solid var(--line)", borderRadius: 13, background: "var(--bg-soft)" }}>
            <div className="item">
              <div className="photo" style={{ width: 42, height: 42, borderRadius: 11, flex: "none" }}><Photo src={x.photo} alt={x.name} /></div>
              <div>
                <b style={{ fontSize: ".93rem" }}>{x.name}</b>
                <span className="mu" style={{ fontSize: ".78rem", display: "block" }}>
                  {kind === "doctor" ? `${x.role} · ${WEEK.filter((w) => x.days?.includes(w.d)).map((w) => w.n.slice(0, 3)).join(", ")}` : `${euro(x.price)} · ${duration(x.min)}`}
                </span>
              </div>
            </div>
            <div style={{ display: "flex", gap: 6, flex: "none" }}>
              <button className="btn alt small" onClick={() => { setErr(""); setF({ ...x }); }}>Ndrysho</button>
              <button className="btn ghost small" onClick={() => confirm(`Të çaktivizohet ${x.name}?`) && send({ id: x.id, active: false })}>Fshi</button>
            </div>
          </div>
        ))}
      </div>

      {f && (
        <div className="modalBack" onClick={() => setF(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="moduleTitle"><h2>{f.id ? "Ndrysho" : "Shto"} {kind === "doctor" ? "mjekun" : "shërbimin"}</h2><button className="chip" onClick={() => setF(null)}>×</button></div>
            {FIELDS[kind].map(([k, label, type]) => (
              <div className="field" key={k}>
                <label>{label}</label>
                {k === "bio" || k === "long" ? (
                  <textarea value={f[k] ?? ""} placeholder={label} onChange={(e) => setF({ ...f, [k]: e.target.value })} />
                ) : (
                  <input type={type || "text"} step={type === "number" ? "any" : undefined} placeholder={label} value={f[k] ?? ""} onChange={(e) => setF({ ...f, [k]: e.target.value })} />
                )}
              </div>
            ))}
            {kind === "service" && (
              <div className="field"><label>Kategoria</label><select value={f.cat || CATS[0]} onChange={(e) => setF({ ...f, cat: e.target.value })}>{CATS.map((c) => <option key={c}>{c}</option>)}</select></div>
            )}
            <label style={{ fontWeight: 700, color: "var(--navy)", fontSize: ".85rem", display: "block", marginBottom: 8 }}>
              {kind === "doctor" ? "Ditët e punës" : "Mjekët që kryejnë shërbimin"}
            </label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }}>
              {options.map(([v, label]) => (
                <button type="button" key={v} className={`chip ${(f[key] || []).includes(v) ? "sel" : ""}`}
                  onClick={() => setF({ ...f, [key]: (f[key] || []).includes(v) ? f[key].filter((y) => y !== v) : [...(f[key] || []), v] })}>{label}</button>
              ))}
            </div>
            {err && <p className="err" role="alert">{err}</p>}
            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn teal" disabled={busy} onClick={() => send({ id: f.id, data: f })}>{busy ? "Duke ruajtur..." : "Ruaj"}</button>
              <button className="btn alt" onClick={() => setF(null)}>Mbyll</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
