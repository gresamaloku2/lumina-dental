"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import Photo from "../../components/Photo";
import { Icon } from "../../components/Icons";
import { downloadIcs } from "../../lib/ics";
import { api, useAppointments } from "../../lib/useAppointments";
import { CLINIC, DOCTORS, SERVICES, dayKey, dayLabel, doctor, duration, euro, freeDoctor, service, WEEK } from "../../lib/data";

const STEPS = ["Shërbimi", "Mjeku", "Data", "Ora", "Të dhënat", "Konfirmo"];
const DOW = ["Hën", "Mar", "Mër", "Enj", "Pre", "Sht", "Die"];
const MONTHS = ["Janar", "Shkurt", "Mars", "Prill", "Maj", "Qershor", "Korrik", "Gusht", "Shtator", "Tetor", "Nëntor", "Dhjetor"];

export default function Rezervo() {
  const { items, busy, hours = WEEK, availability, ready, error, add, reload } = useAppointments();
  const [step, setStep] = useState(0);
  const [f, setF] = useState({ s: null, did: "any", dk: null, h: null, name: "", phone: "", email: "", notes: "", first: true });
  const [err, setErr] = useState("");
  const [done, setDone] = useState(null);
  const [wait, setWait] = useState(false);
  const [resched, setResched] = useState(null);
  const [month, setMonth] = useState(() => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), 1); });

  useEffect(() => {
    api("/api/auth").then(({ user }) => {
      if (user?.role !== "client") return window.location.replace("/hyr");
      setF((x) => ({ ...x, name: x.name || user.name || "", phone: x.phone || user.phone || "", email: x.email || user.email || "" }));
    }).catch(() => window.location.replace("/hyr"));
    const q = new URLSearchParams(window.location.search);
    const s = q.get("s"), m = q.get("m");
    setF((x) => ({ ...x, ...(m && doctor(m) ? { did: m } : {}), ...(s && service(s) ? { s } : {}) }));
    if (s && service(s)) setStep(m && doctor(m) ? 2 : 1);
    else if (m && doctor(m)) setStep(0);
  }, []);

  useEffect(() => {
    if (!ready || resched !== null) return;
    const r = new URLSearchParams(window.location.search).get("r");
    const o = r && items.find((a) => String(a.no) === r);
    if (!o) return setResched(false);
    setF((x) => ({ ...x, s: o.sid, did: o.did, name: o.name, phone: o.phone || "", email: o.email || "", notes: o.notes || "", first: false }));
    setStep(2);
    setResched(o.no);
  }, [ready, items, resched]);

  const set = (p) => { setF((x) => ({ ...x, ...p })); setErr(""); };
  const svc = f.s ? service(f.s) : null;
  const doc = f.did !== "any" ? doctor(f.did) : null;
  const now = new Date();
  const mine = busy.filter((a) => a.no !== resched);
  const [y, mo, da] = String(f.dk || "").split("-").map(Number);
  const dayObj = f.dk && y && mo && da ? new Date(y, mo - 1, da) : null;
  const availableDocs = svc ? svc.docs.map(doctor).filter(Boolean) : DOCTORS;
  const slotsFor = (d) => {
    const w = hours.find((x) => x.d === d.getDay());
    if (!w || w.o == null || w.c == null) return [];
    return Array.from({ length: Math.max(0, w.c - w.o) }, (_, i) => `${String(w.o + i).padStart(2, "0")}:00`);
  };
  const slotDoctor = (h) => (dayObj && slotsFor(dayObj).includes(h) ? freeDoctor(f.s, f.did, dayObj, h, mine) : null);
  const isPast = (d, h) => dayKey(d) === dayKey(now) && parseInt(h) <= now.getHours();
  const worksOn = (d) => {
    const w = hours.find((x) => x.d === d.getDay());
    if (!w || w.o == null || w.c == null) return false;
    const pool = svc ? (f.did === "any" ? svc.docs : [f.did]) : [];
    return svc && pool.some((id) => doctor(id)?.days.includes(d.getDay()));
  };

  // Kalendari: deri në ditët e konfiguruara në panelin admin
  const maxDate = useMemo(() => {
    const d = new Date(); d.setDate(d.getDate() + (Number(availability?.advanceDays) || 21)); d.setHours(0, 0, 0, 0); return d;
  }, [availability?.advanceDays]);
  const calCells = useMemo(() => {
    const first = new Date(month.getFullYear(), month.getMonth(), 1);
    const offset = (first.getDay() + 6) % 7; // e hënë = 0
    const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    const cells = Array.from({ length: offset }, () => null);
    for (let i = 1; i <= daysInMonth; i++) {
      const d = new Date(month.getFullYear(), month.getMonth(), i);
      const enabled = d >= new Date(now.getFullYear(), now.getMonth(), now.getDate()) && d <= maxDate && worksOn(d);
      cells.push({ d, enabled });
    }
    return cells;
  }, [month, svc, f.did, maxDate]);

  const canPrev = month > new Date(now.getFullYear(), now.getMonth(), 1);
  const canNext = new Date(month.getFullYear(), month.getMonth() + 1, 1) <= maxDate;

  function next() {
    const phone = f.phone.replace(/[\s-]/g, "");
    if (step === 0 && !svc) return setErr("Zgjidh një shërbim për të vazhduar.");
    if (step === 1 && doc && svc && !svc.docs.includes(doc.id)) return setErr("Ky mjek nuk kryen këtë shërbim.");
    if (step === 2 && !dayObj) return setErr("Zgjidh një datë nga kalendari.");
    if (step === 3 && (!f.h || !slotDoctor(f.h))) return setErr("Zgjidh një orë të lirë.");
    if (step === 4) {
      if (f.name.trim().length < 3) return setErr("Shkruaj emrin dhe mbiemrin e plotë.");
      if (!/^(\+383|0)?4\d{7}$/.test(phone)) return setErr("Shkruaj numrin e telefonit të Kosovës, p.sh. 044123456.");
      if (f.email && !/^\S+@\S+\.\S+$/.test(f.email.trim())) return setErr("Email-i nuk është i saktë.");
    }
    setErr("");
    setStep((s) => Math.min(STEPS.length - 1, s + 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function confirm() {
    if (!dayObj || !f.h || !svc) return setErr("Plotëso të dhënat e terminit.");
    const did = slotDoctor(f.h);
    if (!did) { setStep(3); return setErr("Kjo orë sapo u zu. Zgjidh një tjetër."); }
    setWait(true); setErr("");
    try {
      const item = await add({
        replaceNo: resched || undefined, sid: f.s, did, dk: f.dk, dl: dayLabel(dayObj), h: f.h,
        name: f.name.trim(), phone: f.phone.trim(), email: f.email.trim(), notes: f.notes.trim(), first: f.first,
      });
      setDone(item);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e) { setStep(3); set({ h: null }); setErr(e.message); reload(); }
    finally { setWait(false); }
  }

  if (done) {
    const s = service(done.sid);
    const msg = encodeURIComponent(`Përshëndetje, konfirmoj terminin ${done.ref || "#" + done.no}: ${s?.name}, ${done.dl} në ${done.h} me ${doctor(done.did)?.name}. Emri: ${done.name}, tel: ${done.phone}.`);
    return (
      <div className="success wizard">
        <div className="bigcheck">✓</div>
        <span className="eyebrow center">Rezervim i konfirmuar</span>
        <h1 className="h1">Termini ynë është i rezervuar</h1>
        <p className="mu">Ruaj kodin e rezervimit dhe shiko terminin në seksionin “Terminet”.</p>
        <div className="refBox">{done.ref || `LD-${String(done.no).padStart(6, "0")}`}</div>
        <div className="card" style={{ textAlign: "left", marginTop: 10 }}>
          {[["Shërbimi", s?.name], ["Mjeku", doctor(done.did)?.name], ["Data", done.dl], ["Ora", done.h], ["Pacienti", done.name], ["Telefoni", done.phone], ["Statusi", done.status === "approved" ? "I aprovuar" : "Në pritje"]].map(([k, v]) => (
            <div className="sumrow" key={k}><span className="mu">{k}</span><b>{v}</b></div>
          ))}
        </div>
        <div className="card" style={{ marginTop: 14, textAlign: "left", background: "var(--teal-soft)", border: 0, boxShadow: "none" }}>
          Hapi i fundit: dërgo konfirmimin në WhatsApp që ekipi ynë ta verifikojë terminin.
        </div>
        <div style={{ display: "grid", gap: 8, marginTop: 14 }}>
          <a className="btn wa" href={`https://wa.me/${CLINIC.wa}?text=${msg}`} target="_blank" rel="noopener noreferrer">Dërgo konfirmimin në WhatsApp</a>
          <button className="btn alt" onClick={() => downloadIcs(done, s)}>Shto në kalendar</button>
          <Link href="/terminet" className="btn teal">Shiko terminet e mia</Link>
        </div>
      </div>
    );
  }

  if (!ready || error) return (
    <div className="wizard">
      <div className="skel" style={{ height: 36, width: 220, marginBottom: 20 }} />
      {[1, 2, 3].map((i) => <div className="skel skelCard" key={i} />)}
      {error && <p className="err">Nuk u ngarkuan të dhënat: {error.message}</p>}
    </div>
  );

  return (
    <section className="section wizard">
      <span className="eyebrow">Rezervim online</span>
      <h1 className="h1">{resched ? "Ndrysho terminin" : "Rezervo terminin"}</h1>
      <p className="lead">Gjashtë hapa të thjeshtë deri te buzëqeshja juaj e re.</p>
      <div className="stepper" aria-label="Hapat e rezervimit">
        {STEPS.map((t, i) => (<div key={t} className={`st ${i === step ? "now" : i < step ? "done" : ""}`}><span>{i < step ? "✓" : i + 1}</span>{t}</div>))}
      </div>

      {step === 0 && (
        <>
          <h2>1. Zgjidh shërbimin</h2>
          <div className="grid2">
            {SERVICES.map((s) => (
              <button type="button" key={s.id} className={`card link serviceCard ${f.s === s.id ? "sel" : ""}`}
                style={{ padding: 0, textAlign: "left", borderColor: f.s === s.id ? "var(--teal)" : undefined, boxShadow: f.s === s.id ? "0 0 0 3px rgba(15,184,176,.12)" : undefined }}
                onClick={() => set({ s: s.id, did: f.did !== "any" && s.docs.includes(f.did) ? f.did : "any", dk: null, h: null })}>
                <div className="photo serviceShot"><Photo src={s.photo} alt={s.name} /></div>
                <div className="body">
                  <div className="spread"><b>{s.name}</b><span className="price">{euro(s.price)}</span></div>
                  <p className="mu">{s.short}</p>
                  <div className="foot"><span className="tag"><Icon name="clock" size={14} /> {duration(s.min)}</span><span className="more">{f.s === s.id ? "✓ Zgjedhur" : "Zgjidh →"}</span></div>
                </div>
              </button>
            ))}
          </div>
        </>
      )}

      {step === 1 && svc && (
        <>
          <h2>2. Zgjidh mjekun</h2>
          <p className="mu" style={{ marginBottom: 14 }}>Shërbimi: <b>{svc.name}</b> · Nëse nuk keni preferencë, zgjidhni “Cilido mjek i lirë”.</p>
          <button type="button" className={`opt ${f.did === "any" ? "sel" : ""}`} onClick={() => set({ did: "any", dk: null, h: null })}>
            <span className="item"><span className="avatar"><Icon name="logo" size={22} /></span><span><b>Cilido mjek i lirë</b><small>Sistemi zgjedh automatikisht orarin e parë të lirë</small></span></span>
            <span className="more">{f.did === "any" ? "✓" : "→"}</span>
          </button>
          <div className="grid2">
            {availableDocs.map((d) => (
              <button type="button" key={d.id} className={`opt ${f.did === d.id ? "sel" : ""}`} style={{ margin: 0 }} onClick={() => set({ did: d.id, dk: null, h: null })}>
                <span className="item"><span className="photo doctorShot"><Photo src={d.photo} alt={d.name} /></span><span><b>{d.name}</b><small>{d.role}</small></span></span>
                <span className="more">{f.did === d.id ? "✓" : "→"}</span>
              </button>
            ))}
          </div>
        </>
      )}

      {step === 2 && svc && (
        <>
          <h2>3. Zgjidh datën</h2>
          <p className="mu" style={{ marginBottom: 14 }}>Ditët e disponueshme janë aktivizuar sipas orarit të klinikës dhe mjekut.</p>
          <div className="calendar">
            <div className="calHead">
              <button type="button" className="chip" disabled={!canPrev} onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}>←</button>
              <b>{MONTHS[month.getMonth()]} {month.getFullYear()}</b>
              <button type="button" className="chip" disabled={!canNext} onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}>→</button>
            </div>
            <div className="calGrid">
              {DOW.map((w) => <div className="calDow" key={w}>{w}</div>)}
              {calCells.map((c, i) => c ? (
                <button type="button" key={i} disabled={!c.enabled}
                  className={`calDay ${f.dk === dayKey(c.d) ? "sel" : ""} ${dayKey(c.d) === dayKey(now) ? "today" : ""}`}
                  onClick={() => set({ dk: dayKey(c.d), h: null })}>{c.d.getDate()}</button>
              ) : <div key={i} />)}
            </div>
          </div>
          <div className="card" style={{ background: "var(--bg-soft)", boxShadow: "none" }}>
            <b>Orari i punës</b>
            {hours.map((w) => <div className="hrow" key={w.d}><span>{w.n}</span><span>{w.o == null || w.c == null ? "Mbyllur" : `${String(w.o).padStart(2, "0")}:00 – ${String(w.c).padStart(2, "0")}:00`}</span></div>)}
          </div>
        </>
      )}

      {step === 3 && svc && dayObj && (
        <>
          <h2>4. Zgjidh orën</h2>
          <p className="mu" style={{ marginBottom: 14 }}>{dayLabel(dayObj)} · Orat e zëna janë çaktivizuar automatikisht.</p>
          <div className="slotGrid">
            {slotsFor(dayObj).map((h) => {
              const d = slotDoctor(h);
              return (
                <button type="button" key={h} disabled={!d || isPast(dayObj, h)} className={`slot ${f.h === h ? "sel" : ""}`}
                  onClick={() => set({ h })}>{h}</button>
              );
            })}
          </div>
          {f.h && slotDoctor(f.h) && (
            <div className="card" style={{ marginTop: 16, background: "var(--teal-soft)", border: 0, boxShadow: "none" }}>
              <b>Mjeku i caktuar: {doctor(slotDoctor(f.h)).name}</b>
              <p className="mu">{doctor(slotDoctor(f.h)).role}</p>
            </div>
          )}
          {!slotsFor(dayObj).some((h) => slotDoctor(h) && !isPast(dayObj, h)) && (
            <div className="empty" style={{ marginTop: 12 }}>Nuk ka orë të lira këtë ditë. Kthehu dhe zgjidh një datë tjetër.</div>
          )}
        </>
      )}

      {step === 4 && (
        <>
          <h2>5. Të dhënat e pacientit</h2>
          <p className="mu" style={{ marginBottom: 14 }}>Të dhënat përdoren vetëm për konfirmimin e terminit dhe kontakt nga klinika.</p>
          <div className="card">
            <div className="field"><label>Emri dhe mbiemri *</label><input required placeholder="p.sh. Arta Krasniqi" autoComplete="name" value={f.name} onChange={(e) => set({ name: e.target.value })} /></div>
            <div className="field"><label>Numri i telefonit *</label><input required type="tel" placeholder="044 123 456" autoComplete="tel" value={f.phone} onChange={(e) => set({ phone: e.target.value })} /></div>
            <div className="field"><label>Email</label><input type="email" placeholder="email@shembull.com" autoComplete="email" value={f.email} onChange={(e) => set({ email: e.target.value })} /></div>
            <label className="check"><input type="checkbox" checked={f.first} onChange={(e) => set({ first: e.target.checked })} /> Vij për herë të parë në këtë klinikë</label>
            <div className="field"><label>Shënim shtesë për mjekun (opsional)</label><textarea rows={3} placeholder="Alergji, dhimbje, ilaçe që merrni..." value={f.notes} onChange={(e) => set({ notes: e.target.value })} /></div>
          </div>
        </>
      )}

      {step === 5 && svc && dayObj && (
        <>
          <h2>6. Rishiko dhe konfirmo</h2>
          <p className="mu" style={{ marginBottom: 14 }}>Kontrollo të dhënat para se të ruash terminin.</p>
          <div className="card">
            {[
              ["Shërbimi", svc.name],
              ["Çmimi", euro(svc.price)],
              ["Kohëzgjatja", duration(svc.min)],
              ["Mjeku", doctor(slotDoctor(f.h) || (f.did !== "any" ? f.did : null))?.name],
              ["Data", dayLabel(dayObj)],
              ["Ora", f.h],
              ["Emri", f.name],
              ["Telefoni", f.phone],
              ["Email", f.email || "—"],
              ...(f.notes ? [["Shënim", f.notes]] : []),
            ].map(([k, v]) => <div className="sumrow" key={k}><span className="mu">{k}</span><b>{v}</b></div>)}
          </div>
          <p className="mu" style={{ marginTop: 12 }}>Duke konfirmuar, termini ruhet në databazë dhe merr një kod unik. Pagesa bëhet në klinikë.</p>
        </>
      )}

      <p className="err" role="alert">{err}</p>
      <div className="navbtns">
        {step > 0 && <button type="button" className="btn alt" onClick={() => { setErr(""); setStep((s) => s - 1); }}>← Mbrapa</button>}
        {step < STEPS.length - 1
          ? <button type="button" className="btn teal" onClick={next}>Vazhdo →</button>
          : <button type="button" className="btn teal" disabled={wait} onClick={confirm}>{wait ? "Duke ruajtur..." : "Konfirmo terminin ✓"}</button>}
      </div>
    </section>
  );
}
