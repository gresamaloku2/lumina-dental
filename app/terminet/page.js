"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { CLINIC, doctor, duration, euro, service } from "../../lib/data";
import { downloadIcs } from "../../lib/ics";
import { STATUS, api, useAppointments } from "../../lib/useAppointments";
import { Icon } from "../../components/Icons";

function countdown(ms) {
  const diff = ms - Date.now();
  if (diff <= 0) return "Ka kaluar";
  const h = Math.floor(diff / 3600000);
  if (h < 1) return "Pas më pak se një ore";
  if (h < 24) return `Pas ${h} orësh`;
  return `Pas ${Math.floor(h / 24)} ditësh`;
}

export default function Terminet() {
  const { items, ready, error, setStatus } = useAppointments();
  const [user, setUser] = useState(null);
  const [tab, setTab] = useState("upcoming");
  const [detail, setDetail] = useState(null);
  const [toast, setToast] = useState("");
  useEffect(() => {
    api("/api/auth").then(({ user: u }) => u?.role === "client" ? setUser(u) : window.location.replace(u ? "/admin" : "/hyr"))
      .catch(() => window.location.replace("/hyr"));
  }, []);

  const now = Date.now();
  const upcoming = items.filter((a) => ["pending", "approved"].includes(a.status) && a.startMs >= now);
  const completed = items.filter((a) => a.status === "completed" || (["pending", "approved"].includes(a.status) && a.startMs < now));
  const cancelled = items.filter((a) => ["cancelled", "rejected"].includes(a.status));
  const list = { upcoming, completed, cancelled }[tab];

  const [toastErr, setToastErr] = useState(false);
  const notify = (m, isErr = false) => { setToast(m); setToastErr(isErr); setTimeout(() => setToast(""), 3200); };
  const cancel = async (o) => {
    if (!confirm(`Të anulohet termini ${o.ref || "#" + o.no}?`)) return;
    try { await setStatus(o.no, "cancelled"); setDetail(null); notify("Termini u anulua me sukses."); }
    catch (e) { notify(e.message, true); }
  };

  const nextUpcoming = upcoming.slice().sort((a, b) => a.startMs - b.startMs)[0];
  const nextService = nextUpcoming ? service(nextUpcoming.sid) : null;
  const nextDoctor = nextUpcoming ? doctor(nextUpcoming.did) : null;

  if (!ready || !user) return (
    <div className="wizard"><div className="skel" style={{ height: 90, marginBottom: 16 }} />{[1, 2, 3].map((i) => <div className="skel skelCard" key={i} />)}</div>
  );

  return (
    <section className="section shell">
      {toast && <div className="toast" style={toastErr ? { background: "var(--no)" } : undefined}>{toast}</div>}
      <div className="clientHero">
        <div className="clientHeroCopy">
          <span className="badge">Hapësira e Klientit</span>
          <h1 className="h1">Përshëndetje, {user.name?.split(" ")[0] || "pacient"}</h1>
          <p className="mu">Këtu ke të gjitha terminet, statusin dhe mundësinë për rezervim të ri.</p>
        </div>
        {nextUpcoming ? (
          <div className="nextAppointment">
            <span className="nextLabel">Termini yt i ardhshëm</span>
            <b>{nextService?.name || "Shërbim dentar"}</b>
            <p>{nextUpcoming.dl} · {nextUpcoming.h}</p>
            <small>{nextDoctor?.name || "Mjeku"} · {nextUpcoming.ref}</small>
          </div>
        ) : (
          <div className="nextAppointment emptyAppointment">
            <span className="nextLabel">Nuk ke termin të ardhshëm</span>
            <b>Rezervo vizitën tuaj</b>
            <Link href="/rezervo" className="btn teal small">Zgjidh termin</Link>
          </div>
        )}
      </div>

      <div className="quickActions">
        <Link href="/rezervo" className="quickAction"><span className="quickIcon"><Icon name="plus" size={20} /></span><span><b>Rezervo termin</b><small>Zgjidh shërbimin dhe orën</small></span></Link>
        <Link href="/profil" className="quickAction"><span className="quickIcon"><Icon name="user" size={20} /></span><span><b>Profili im</b><small>Të dhënat dhe preferencat</small></span></Link>
        <Link href="/sherbimet" className="quickAction"><span className="quickIcon"><Icon name="sparkle" size={20} /></span><span><b>Shërbimet</b><small>Shiko trajtimet dhe çmimet</small></span></Link>
      </div>

      <div className="grid3">
        <div className="card statCard teal"><b>{upcoming.length}</b><p>Termine të ardhshme</p></div>
        <div className="card statCard"><b>{completed.length}</b><p>Të përfunduara</p></div>
        <div className="card statCard"><b>{cancelled.length}</b><p>Të anuluara / refuzuara</p></div>
      </div>

      <div className="tabs">
        {[["upcoming", "Të ardhshme"], ["completed", "Të përfunduara"], ["cancelled", "Të anuluara"]].map(([id, label]) => (
          <button key={id} className={tab === id ? "sel" : ""} onClick={() => setTab(id)}>{label} ({({ upcoming, completed, cancelled })[id].length})</button>
        ))}
      </div>

      {error && <p className="err">Gabim në ngarkim: {error.message}</p>}
      {!list.length && <div className="empty"><Icon name="calendar" size={28} /><h3 style={{ marginTop: 10 }}>Nuk ka termine në këtë kategori</h3><p className="mu">Rezervo një termin të ri në pak hapa.</p><Link href="/rezervo" className="btn teal" style={{ width: "auto", marginTop: 14 }}>Rezervo tani</Link></div>}

      <div className="grid2">
        {list.map((o) => {
          const s = service(o.sid), d = doctor(o.did);
          const effective = o.status === "completed" ? "completed" : o.status === "pending" && o.startMs < now ? "completed" : o.status;
          const msg = encodeURIComponent(`Përshëndetje, termini im ${o.ref || "#" + o.no}: ${s?.name || ""}, ${o.dl} në ${o.h}.`);
          return (
            <div className="card" key={o.no}>
              <div className="spread" style={{ alignItems: "center" }}>
                <div><span className="mu" style={{ fontSize: ".76rem", fontWeight: 800, letterSpacing: ".06em" }}>{o.ref || `REZ-${o.no}`}</span><h3 style={{ margin: "2px 0 0" }}>{s?.name || "Shërbim"}</h3></div>
                <span className={`statusTag ${effective}`}>{effective === "completed" ? "I përfunduar" : STATUS[o.status]}</span>
              </div>
              <div style={{ display: "grid", gap: 6, marginTop: 12, fontSize: ".9rem" }}>
                <p style={{ margin: 0 }}><Icon name="calendar" size={15} /> {o.dl} · {o.h} <span className="mu">({duration(s?.min)})</span></p>
                <p style={{ margin: 0 }}><Icon name="user" size={15} /> {d?.name || "Mjeku"} · {s ? euro(s.price) : ""}</p>
              </div>
              {o.notes && <p className="note" style={{ marginTop: 8 }}>“{o.notes}”</p>}
              {tab === "upcoming" && <p className="mu" style={{ marginTop: 8, color: "var(--teal-dark)", fontWeight: 700 }}>{countdown(o.startMs)}</p>}
              <div style={{ display: "flex", gap: 7, flexWrap: "wrap", marginTop: 14 }}>
                <button className="btn alt small" onClick={() => setDetail(o)}>Detajet</button>
                {tab === "upcoming" && <>
                  <a className="btn wa small" href={`https://wa.me/${CLINIC.wa}?text=${msg}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                  <button className="btn alt small" onClick={() => downloadIcs(o, s)}>Kalendar</button>
                  <Link className="btn teal small" href={`/rezervo?r=${o.no}`}>Ndrysho</Link>
                  <button className="btn ghost small" onClick={() => cancel(o)}>Anulo</button>
                </>}
              </div>
            </div>
          );
        })}
      </div>

      {detail && (
        <div className="modalBack" onClick={() => setDetail(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="spread"><h2 style={{ margin: 0 }}>Detajet e terminit</h2><button className="chip" onClick={() => setDetail(null)}>×</button></div>
            <div className="refBox" style={{ fontSize: "1.1rem" }}>{detail.ref || `REZ-${detail.no}`}</div>
            <div className="card" style={{ boxShadow: "none", marginTop: 8 }}>
              {[["Shërbimi", service(detail.sid)?.name], ["Mjeku", doctor(detail.did)?.name], ["Data", detail.dl], ["Ora", detail.h], ["Çmimi", euro(service(detail.sid)?.price)], ["Emri", detail.name], ["Telefoni", detail.phone], ["Email", detail.email || "—"], ["Shënim", detail.notes || "—"], ["Statusi", STATUS[detail.status]]].map(([k, v]) => (
                <div className="sumrow" key={k}><span className="mu">{k}</span><b>{v}</b></div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 14 }}>
              {["pending", "approved"].includes(detail.status) && (
                <><Link href={`/rezervo?r=${detail.no}`} className="btn teal small">Ndrysho terminin</Link><button className="btn ghost small" onClick={() => cancel(detail)}>Anulo</button></>
              )}
              <button className="btn alt small" onClick={() => setDetail(null)}>Mbyll</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
