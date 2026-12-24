"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Photo from "../../components/Photo";
import { Icon } from "../../components/Icons";
import { STATUS, api, useAppointments } from "../../lib/useAppointments";
import { doctor, service } from "../../lib/data";

export default function Profili() {
  const { items, ready } = useAppointments();
  const [u, setU] = useState(null);
  const [form, setForm] = useState({ name: "", phone: "", avatar: "" });
  const [prefs, setPrefs] = useState({ notify_email: true, notify_wa: true, privacy: false });
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [wait, setWait] = useState(false);

  useEffect(() => {
    api("/api/auth").then(({ user }) => {
      if (!user) return window.location.replace("/hyr");
      if (user.role === "admin") return window.location.replace("/admin");
      setU(user);
      setForm({ name: user.name || "", phone: user.phone || "", avatar: user.avatar || "" });
      setPrefs({ notify_email: !!user.notify_email, notify_wa: !!user.notify_wa, privacy: !!user.privacy });
    }).catch(() => window.location.replace("/hyr"));
  }, []);

  const notify = (t, isErr = false) => { isErr ? setErr(t) : setMsg(t); setTimeout(() => { setMsg(""); setErr(""); }, 4000); };
  const saveProfile = async (e) => {
    e.preventDefault(); setWait(true);
    try { await api("/api/auth", "POST", { action: "profile", ...form }); setU((x) => ({ ...x, ...form })); notify("Profili u përditësua me sukses."); }
    catch (x) { notify(x.message, true); } finally { setWait(false); }
  };
  const savePrefs = async () => {
    try { await api("/api/auth", "POST", { action: "preferences", ...prefs }); setU((x) => ({ ...x, ...prefs })); notify("Preferencat u ruajtën."); }
    catch (x) { notify(x.message, true); }
  };
  const logout = async () => { await api("/api/auth", "POST", { action: "logout" }); window.location.href = "/hyr"; };

  if (!u || !ready) return <div className="wizard"><div className="skel" style={{ height: 120, marginBottom: 16 }} />{[1, 2].map((i) => <div className="skel skelCard" key={i} />)}</div>;

  const history = items.slice().reverse().slice(0, 6);

  return (
    <section className="section shell">
      {msg && <div className="toast" style={{ background: "var(--ok)" }}>{msg}</div>}
      {err && <div className="toast" style={{ background: "var(--no)" }}>{err}</div>}

      <div className="shellTop">
        <div className="item">
          <div className="photo doctorBig" style={{ width: 84, height: 84 }}>
            {form.avatar ? <Photo src={form.avatar} alt="Foto e profilit" /> : <div className="avatar big" style={{ width: "100%", height: "100%", borderRadius: 0 }}><Icon name="user" size={32} /></div>}
          </div>
          <div>
            <span className="badge">Profili i Klientit</span>
            <h1 className="h1" style={{ margin: "6px 0 2px" }}>{u.name}</h1>
            <p className="mu">{u.email} · {u.phone || "Pa telefon"}</p>
          </div>
        </div>
        <button className="btn ghost small" onClick={logout}><Icon name="logout" size={16} /> Dil nga llogaria</button>
      </div>

      <div className="grid3 profileStats">
        <div className="card statCard teal"><b>{items.filter((o) => ["pending", "approved"].includes(o.status) && o.startMs >= Date.now()).length}</b><p>Termine të ardhshme</p></div>
        <div className="card statCard"><b>{items.filter((o) => o.status === "completed").length}</b><p>Vizita të përfunduara</p></div>
        <div className="card statCard"><b>{items.filter((o) => ["cancelled", "rejected"].includes(o.status)).length}</b><p>Termine të anuluara</p></div>
      </div>

      <div className="panelGrid">
        <form className="card" onSubmit={saveProfile}>
          <div className="moduleTitle"><h2>Të dhënat personale</h2><span className="badge navy">Modifikohet</span></div>
          <div className="field"><label>Emri dhe mbiemri</label><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
          <div className="field"><label>Numri i telefonit</label><input type="tel" value={form.phone} placeholder="044 123 456" onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
          <div className="field"><label>Email</label><input value={u.email} disabled style={{ background: "var(--bg-soft)", color: "var(--mu)" }} /></div>
          <div className="field"><label>URL e foto e profilit (opsionale)</label><input type="url" placeholder="https://..." value={form.avatar} onChange={(e) => setForm({ ...form, avatar: e.target.value })} /></div>
          <button className="btn teal" disabled={wait}>{wait ? "Duke ruajtur..." : "Ruaj ndryshimet"}</button>
        </form>

        <div className="card">
          <div className="moduleTitle"><h2>Cilësimet e llogarisë</h2><Icon name="settings" size={18} /></div>
          <p className="mu" style={{ marginBottom: 14 }}>Kontrollo si të kontaktojmë dhe cilat të dhëna ndahen.</p>
          <label className="check"><input type="checkbox" checked={prefs.notify_email} onChange={(e) => setPrefs({ ...prefs, notify_email: e.target.checked })} /> <span><b>Njoftimet me email</b><br /><span className="mu">Konfirmime dhe ndryshime të terminit</span></span></label>
          <label className="check"><input type="checkbox" checked={prefs.notify_wa} onChange={(e) => setPrefs({ ...prefs, notify_wa: e.target.checked })} /> <span><b>Udhëzime në WhatsApp</b><br /><span className="mu">Kujtesa para vizitës</span></span></label>
          <label className="check"><input type="checkbox" checked={prefs.privacy} onChange={(e) => setPrefs({ ...prefs, privacy: e.target.checked })} /> <span><b>Privatësi e zgjeruar</b><br /><span className="mu">Fshih numrin nga listat e recepcionit</span></span></label>
          <button className="btn" onClick={savePrefs}>Ruaj preferencat</button>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 14 }}>
            <Link href="/terminet" className="btn alt small">Terminet e mia</Link>
            <Link href="/admin/hyr" className="btn alt small">Hyrje administrator</Link>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="moduleTitle"><h2>Historiku i termineve</h2><Link href="/terminet" className="more">Shiko të gjitha →</Link></div>
        {history.length ? (
          <div className="tableWrap"><table>
            <thead><tr><th>Kodi</th><th>Shërbimi</th><th>Mjeku</th><th>Data & Ora</th><th>Statusi</th></tr></thead>
            <tbody>{history.map((o) => (
              <tr key={o.no}>
                <td><b>{o.ref || `#${o.no}`}</b></td>
                <td>{service(o.sid)?.name || "—"}</td>
                <td>{doctor(o.did)?.name || "—"}</td>
                <td>{o.dl} · {o.h}</td>
                <td><span className={`statusTag ${o.status}`}>{STATUS[o.status]}</span></td>
              </tr>
            ))}</tbody>
          </table></div>
        ) : <div className="empty">Ende nuk keni termine. <Link href="/rezervo" className="more">Rezervo tani →</Link></div>}
      </div>
    </section>
  );
}
