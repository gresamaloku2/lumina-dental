"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "../lib/useAppointments";

export default function Login({ admin, accounts }) {
  const [reg, setReg] = useState(false);
  const [f, setF] = useState({});
  const [err, setErr] = useState("");
  const [wait, setWait] = useState(false);
  const set = (k, v) => setF((p) => ({ ...p, [k]: v }));

  const go = (role) => { window.location.href = role === "admin" ? "/admin" : "/terminet"; };

  async function submit(e) {
    e.preventDefault(); setWait(true); setErr("");
    try {
      const { role } = await api("/api/auth", "POST", { ...f, action: reg ? "register" : "login" });
      go(role);
    } catch (x) { setErr(x.message); setWait(false); }
  }

  async function quickLogin(isAdmin) {
    setWait(true); setErr("");
    setF({ email: accounts?.[isAdmin ? "admin" : "client"]?.email || "", password: accounts?.[isAdmin ? "admin" : "client"]?.password || "" });
    try {
      const { role } = await api("/api/auth", "POST", { action: "demo", admin: isAdmin });
      go(role);
    } catch (x) { setErr(x.message); setWait(false); }
  }

  function fill(isAdmin) {
    const a = accounts?.[isAdmin ? "admin" : "client"];
    if (!a) return;
    setReg(false); setErr("");
    setF({ email: a.email, password: a.password });
  }

  useEffect(() => { setErr(""); }, [admin]);

  const client = accounts?.client || { email: "pacienti@luminadental.example", password: "klient2026" };
  const staff = accounts?.admin || { email: "admin@luminadental.example", password: "staf2026", configured: true };
  const title = reg ? "Krijo llogari klienti" : "Hyrje në Lumina Dental";
  const sub = reg
    ? "Krijo llogari për të rezervuar termine dhe për t’i menaxhuar online."
    : admin
      ? "Një hyrje e vetme për Staf dhe Klient — sistemi njeh rolin automatikisht."
      : "Hyr me llogarinë e klientit ose të stafit; zgjidh të dhënat më poshtë ose shkruaj vetë.";

  return (
    <div className="authWrap">
      <aside className="authAside">
        <span className="eyebrow" style={{color:'#bfe8ea'}}>Lumina Dental</span>
        <h2>{admin ? "Panel i administrimit" : "Hapësira e klientit"}</h2>
        <p>{sub}</p>
        <div className="authPoints">
          {admin ? (
            <>
              <div className="authPoint"><b>Terminet</b><span>Shiko, aprovo, refuzo dhe menaxho rezervimet.</span></div>
              <div className="authPoint"><b>Klientët</b><span>Shiko listën e klientëve dhe kontaktet.</span></div>
              <div className="authPoint"><b>Katalogu</b><span>Ndrysho mjekët, shërbimet dhe çmimet.</span></div>
            </>
          ) : (
            <>
              <div className="authPoint"><b>Rezervim i shpejtë</b><span>Zgjidh shërbimin, mjekun dhe orën e lirë.</span></div>
              <div className="authPoint"><b>Terminet e mia</b><span>Shiko, ndrysho ose anulo terminet.</span></div>
              <div className="authPoint"><b>WhatsApp & Kalendar</b><span>Konfirmo terminin dhe shtoje në kalendar.</span></div>
            </>
          )}
        </div>
      </aside>

      <form className="card authCard" onSubmit={submit}>
        <span className={`badge ${admin ? "admin" : ""}`}>Klient ose Staf · Hyrje e vetme</span>
        <h1 className="h1" style={{marginTop:10}}>{title}</h1>
        <p className="mu" style={{marginBottom:16}}>{sub}</p>

        {!reg && (
          <div className="accountBox">
            <b>Të dhënat e llogarive</b>
            <div className="accountRow">
              <div className="accountInfo">
                <span className="accountTag">KLIENT</span>
                <code>{client.email}</code>
                <code>{client.password}</code>
              </div>
              <div className="accountBtns">
                <button type="button" className="btn sm alt" onClick={() => fill(false)}>Plotëso</button>
                <button type="button" className="btn sm" disabled={wait} onClick={() => quickLogin(false)}>Hyr</button>
              </div>
            </div>
            <div className="accountRow">
              <div className="accountInfo">
                <span className="accountTag admin">STAF</span>
                <code>{staff.email}</code>
                <code>{staff.password}</code>
              </div>
              <div className="accountBtns">
                <button type="button" className="btn sm alt" onClick={() => fill(true)}>Plotëso</button>
                <button type="button" className="btn sm" disabled={wait} onClick={() => quickLogin(true)}>Hyr</button>
              </div>
            </div>
          </div>
        )}

        {reg && <div className="field"><label>Emri dhe mbiemri</label><input required placeholder="p.sh. Arta Krasniqi" value={f.name || ""} onChange={(e) => set("name", e.target.value)} /></div>}
        {reg && <div className="field"><label>Telefoni</label><input required type="tel" placeholder="044 123 456" value={f.phone || ""} onChange={(e) => set("phone", e.target.value)} /></div>}
        <div className="field"><label>Email</label><input required type="email" placeholder="email@shembull.com" value={f.email || ""} onChange={(e) => set("email", e.target.value)} /></div>
        <div className="field"><label>Fjalëkalimi</label><input required type="password" placeholder={reg ? "Minimum 8 karaktere" : "Fjalëkalimi yt"} value={f.password || ""} onChange={(e) => set("password", e.target.value)} /></div>

        <p className="err" role="alert">{err}</p>
        <div className="formActions">
          <button className="btn" disabled={wait}>{wait ? "Duke u procesuar..." : reg ? "Regjistrohu" : "Hyr"}</button>
          {!admin && <button type="button" className="btn alt" onClick={() => { setReg(!reg); setErr(""); }}>{reg ? "Kam llogari — Hyr" : "Nuk ke llogari? Regjistrohu"}</button>}
        </div>

        <p className="smallMeta">
          {admin ? <Link href="/hyr">← Hyrja e Klientit</Link> : <Link href="/admin/hyr">Hyrja e Stafit →</Link>}
        </p>
      </form>
    </div>
  );
}
