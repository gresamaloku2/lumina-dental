"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Icon } from "../../components/Icons";
import CatalogAdmin from "../../components/CatalogAdmin";
import { doctor, service, WEEK } from "../../lib/data";
import { STATUS, api } from "../../lib/useAppointments";

const TABS = [
  ["permbledhje", "Përmbledhje & Raporte"],
  ["terminet", "Terminet"],
  ["klientet", "Klientët"],
  ["katalogu", "Mjekët & Shërbimet"],
  ["orari", "Orari & Disponueshmëria"],
];

export default function Admin() {
  const [ok, setOk] = useState(false);
  const [tab, setTab] = useState("permbledhje");
  const [rep, setRep] = useState(null);
  const [settings, setSettings] = useState(null);
  const [q, setQ] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [chartMode, setChartMode] = useState("appointments");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const loadReports = useCallback(() => api("/api/reports").then(setRep).catch((e) => setErr(e.message)), []);
  const loadSettings = useCallback(() => api("/api/settings").then(setSettings).catch(() => {}), []);

  useEffect(() => {
    api("/api/auth").then(({ user }) => {
      if (user?.role === "admin") { setOk(true); loadReports(); loadSettings(); }
      else window.location.replace("/admin/hyr");
    }).catch(() => window.location.replace("/admin/hyr"));

    const interval = setInterval(() => {
      api("/api/auth").then(({ user }) => { if (user?.role === "admin") loadReports(); });
    }, 30000);
    return () => clearInterval(interval);
  }, [loadReports, loadSettings]);

  const toast = (t, isErr = false) => { isErr ? setErr(t) : setMsg(t); setTimeout(() => { setMsg(""); setErr(""); }, 3800); };
  const act = async (a, status, label) => {
    if (!confirm(`${label} terminin e ${a.name} (${a.ref || "#" + a.no})?`)) return;
    try { await api("/api/appointments", "PATCH", { no: a.no, status }); await loadReports(); toast(`Termini u ${label.toLowerCase()} me sukses.`); }
    catch (e) { toast(e.message, true); }
  };
  const saveSettings = async () => {
    setBusy(true);
    try { await api("/api/settings", "POST", settings); await Promise.all([loadSettings(), loadReports()]); toast("Orari dhe disponueshmëria u ruajtën."); }
    catch (e) { toast(e.message, true); } finally { setBusy(false); }
  };

  if (!ok || !rep || !settings) return (
    <div className="wizard">
      <div className="skel" style={{ height: 110, marginBottom: 16 }} />
      <div className="grid4">{[1, 2, 3, 4].map((i) => <div className="skel skelCard" key={i} />)}</div>
      <div className="skel" style={{ height: 260, marginTop: 16 }} />
    </div>
  );

  const s = rep.summary;
  const pendingCount = rep.byStatus.find((x) => x.status === "pending")?.count || 0;
  const filtered = rep.appts
    .filter((a) =>
    (statusFilter === "all" || a.status === statusFilter) &&
    [a.name, a.phone, a.email, a.ref, doctor(a.did)?.name, service(a.sid)?.name, a.dl].join(" ").toLowerCase().includes(q.toLowerCase())
  ).sort((a, b) => (a.status === "pending" ? -1 : 1) - (b.status === "pending" ? -1 : 1));
  const clients = rep.patients.filter((c) => [c.name, c.email, c.phone].join(" ").toLowerCase().includes(q.toLowerCase()));
  const maxChart = Math.max(1, ...rep.monthly.map((m) => chartMode === "revenue" ? m.revenue : m.appointments));
  const totalStatus = Math.max(1, rep.byStatus.reduce((n, x) => n + x.count, 0));

  return (
    <div className="shell adminBody">
      {msg && <div className="toast" style={{ background: "var(--ok)" }}>{msg}</div>}
      {err && <div className="toast" style={{ background: "var(--no)" }}>{err}</div>}

      <div className="shellTop">
        <div>
          <span className="badge navy"><Icon name="shield" size={13} /> Moduli Administrator</span>
          <h1 className="h1" style={{ marginTop: 8 }}>Paneli i klinikës</h1>
          <p className="mu">Statistika në kohë reale, raporte, terminet, klientët, katalogu dhe orari i punës.</p>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <Link href="/" className="btn alt small"><Icon name="home" size={15} /> Faqja publike</Link>
          <button className="btn ghost small" onClick={() => api("/api/auth", "POST", { action: "logout" }).then(() => window.location.replace("/admin/hyr"))}><Icon name="logout" size={15} /> Dil</button>
        </div>
      </div>

      <div className="grid4">
        <div className="card statCard teal"><span className="mu" style={{ fontSize: ".78rem", fontWeight: 800 }}>PACIENTË GJITHSEJ</span><b>{s.patients}</b><p>Të regjistruar në aplikacion</p></div>
        <div className="card statCard"><span className="mu" style={{ fontSize: ".78rem", fontWeight: 800 }}>SOT</span><b>{s.today}</b><p>Termine të planifikuara sot</p></div>
        <div className="card statCard"><span className="mu" style={{ fontSize: ".78rem", fontWeight: 800 }}>TË ARDHSHME</span><b>{s.upcoming}</b><p>Në pritje ose të aprovuara</p></div>
        <div className="card statCard teal"><span className="mu" style={{ fontSize: ".78rem", fontWeight: 800 }}>KJO MUAJ</span><b>{s.monthly}</b><p>Termine këtë muaj</p></div>
      </div>

      <div className="card" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14, flexWrap: "wrap", background: "linear-gradient(120deg,var(--white),var(--teal-soft))" }}>
        <div className="item">
          <div className="roleIcon" style={{ margin: 0 }}><Icon name="chart" size={22} /></div>
          <div><span className="mu" style={{ fontSize: ".78rem", fontWeight: 800 }}>TË ARDHURA TË VLERËSUARA</span><div style={{ fontFamily: "Georgia,serif", fontSize: "1.8rem", color: "var(--navy)", fontWeight: 700 }}>{s.revenue} €</div></div>
        </div>
        <div className="item" style={{ gap: 24 }}>
          <div><span className="mu" style={{ fontSize: ".78rem" }}>Shkalla e aprovimit</span><b style={{ color: "var(--teal-dark)" }}>{s.approvalRate}%</b></div>
          <div><span className="mu" style={{ fontSize: ".78rem" }}>Rezervime gjithsej</span><b style={{ color: "var(--navy)" }}>{rep.appts.length}</b></div>
        </div>
      </div>

      <div className="tabs" style={{ background: "var(--navy)", border: 0 }}>
        {TABS.map(([id, label]) => <button key={id} className={tab === id ? "sel" : ""} onClick={() => { setTab(id); if (id === "terminet") setStatusFilter("pending"); setErr(""); }}>{label}</button>)}
      </div>

      {pendingCount > 0 && (
        <button
          type="button"
          className="card"
          style={{ width: "100%", textAlign: "left", borderColor: "var(--gold)", background: "var(--warn-bg)", cursor: "pointer" }}
          onClick={() => { setStatusFilter("pending"); setTab("terminet"); }}
        >
          <div className="spread" style={{ alignItems: "center" }}>
            <div><b style={{ color: "var(--warn)" }}>{pendingCount} rezervime po presin konfirmim</b><p className="mu" style={{ margin: 0 }}>Kliko këtu për të parë dhe aprovuar terminet e reja.</p></div>
            <span className="more">Shiko →</span>
          </div>
        </button>
      )}

      {tab === "permbledhje" && (
        <div className="panelGrid">
          <div className="card">
            <div className="moduleTitle">
              <h2>Aktiviteti i 6 muajve të fundit</h2>
              <div className="chips" style={{ margin: 0 }}>
                <button className={`chip ${chartMode === "appointments" ? "sel" : ""}`} onClick={() => setChartMode("appointments")}>Terminet</button>
                <button className={`chip ${chartMode === "revenue" ? "sel" : ""}`} onClick={() => setChartMode("revenue")}>Të ardhura (€)</button>
              </div>
            </div>
            <div className="chart">
              {rep.monthly.map((m) => {
                const v = chartMode === "revenue" ? m.revenue : m.appointments;
                return (
                  <div className="chartCol" key={m.key}>
                    <span className="chartVal">{chartMode === "revenue" ? `${v}€` : v}</span>
                    <div className={`chartBar ${chartMode === "revenue" ? "rev" : ""}`} style={{ height: `${Math.max(4, (v / maxChart) * 100)}%` }} title={`${m.label}: ${m.appointments} termine, ${m.revenue} €`} />
                    <span className="chartLab">{m.label}</span>
                  </div>
                );
              })}
            </div>
            <p className="mu" style={{ marginTop: 12 }}>Të ardhurat llogariten nga çmimet e konfiguruar të termineve të aprovuara ose të përfunduara. Pagesa bëhet në klinikë.</p>
          </div>

          <div className="card">
            <div className="moduleTitle"><h2>Statusi i termineve</h2><span className="mu">{rep.appts.length} gjithsej</span></div>
            <div className="donut" style={{ background: `conic-gradient(var(--teal) 0 ${(rep.byStatus.find(x => x.status === "approved").count / totalStatus) * 100}%,
              var(--gold) 0 ${((rep.byStatus.find(x => x.status === "approved").count + rep.byStatus.find(x => x.status === "pending").count) / totalStatus) * 100}%,
              var(--navy) 0 ${((rep.byStatus.find(x => x.status === "approved").count + rep.byStatus.find(x => x.status === "pending").count + rep.byStatus.find(x => x.status === "completed").count) / totalStatus) * 100}%,
              #e2eaf0 0 100%)` }}>
              <div className="donutIn"><b>{s.approvalRate}%</b><span>aprovuar</span></div>
            </div>
            <div className="legend">
              {rep.byStatus.map((x) => <div key={x.status}><i style={{ background: { approved: "var(--teal)", pending: "var(--gold)", completed: "var(--navy)", cancelled: "#d8e2ea", rejected: "var(--no)" }[x.status] }} /><span className="mu" style={{ flex: 1 }}>{STATUS[x.status]}</span><b>{x.count}</b></div>)}
            </div>
          </div>

          <div className="card">
            <div className="moduleTitle"><h2>Shërbimet më të kërkuara</h2></div>
            {rep.byService.length ? rep.byService.map((x) => (
              <div key={x.name} style={{ marginBottom: 12 }}>
                <div className="spread" style={{ fontSize: ".9rem" }}><b>{x.name}</b><span className="mu">{x.count} termine · {x.revenue} €</span></div>
                <div className="barLine"><i style={{ width: `${(x.count / Math.max(1, rep.byService[0].count)) * 100}%` }} /></div>
              </div>
            )) : <div className="empty">Ende nuk ka të dhëna.</div>}
          </div>

          <div className="card">
            <div className="moduleTitle"><h2>Ngarkesa sipas mjekut</h2></div>
            {rep.byDoctor.length ? rep.byDoctor.map((x) => (
              <div key={x.name} style={{ marginBottom: 12 }}>
                <div className="spread" style={{ fontSize: ".9rem" }}><b>{x.name}</b><span className="mu">{x.count} termine</span></div>
                <div className="barLine"><i style={{ width: `${(x.count / Math.max(1, rep.byDoctor[0].count)) * 100}%` }} /></div>
              </div>
            )) : <div className="empty">Ende nuk ka të dhëna.</div>}
          </div>
        </div>
      )}

      {tab === "terminet" && (
        <section className="card">
          <div className="moduleTitle"><h2>Menaxhimi i termineve</h2><span className="mu">{filtered.length} rezultate</span></div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 12 }}>
            <input style={{ flex: "1 1 240px", margin: 0 }} placeholder="Kërko sipas emrit, kodit, telefonit, mjekut..." value={q} onChange={(e) => setQ(e.target.value)} />
            <select style={{ flex: "0 1 190px", margin: 0 }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="all">Të gjitha statuset</option>
              {Object.entries(STATUS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </div>
          {!filtered.length ? <div className="empty">Nuk ka termine për këtë filtër.</div> : (
            <div className="tableWrap"><table>
              <thead><tr><th>Kodi</th><th>Pacienti</th><th>Shërbimi / Mjeku</th><th>Data & Ora</th><th>Statusi</th><th>Veprimet</th></tr></thead>
              <tbody>{filtered.map((a) => (
                <tr key={a.no}>
                  <td><b>{a.ref || `#${a.no}`}</b></td>
                  <td><b>{a.name}</b><div className="mu" style={{ fontSize: ".78rem" }}>{a.phone} {a.email ? `· ${a.email}` : ""}</div></td>
                  <td>{service(a.sid)?.name || "—"}<div className="mu" style={{ fontSize: ".78rem" }}>{doctor(a.did)?.name}</div></td>
                  <td>{a.dl} · <b>{a.h}</b><div className="mu" style={{ fontSize: ".78rem" }}>{service(a.sid) ? `${service(a.sid).price ?? "Sipas konsultës"} €` : ""}</div></td>
                  <td><span className={`statusTag ${a.status}`}>{STATUS[a.status]}</span></td>
                  <td><div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                    {a.status === "pending" && <><button className="btn teal small" onClick={() => act(a, "approved", "Aprovo")}>Aprovo</button><button className="btn ghost small" onClick={() => act(a, "rejected", "Refuzo")}>Refuzo</button></>}
                    {a.status === "approved" && <><button className="btn small" onClick={() => act(a, "completed", "Përfundo")}>Përfundo</button><button className="btn ghost small" onClick={() => act(a, "cancelled", "Anulo")}>Anulo</button></>}
                    {["cancelled", "rejected", "completed"].includes(a.status) && <span className="mu">—</span>}
                  </div></td>
                </tr>
              ))}</tbody>
            </table></div>
          )}
          {filtered.some((a) => a.notes) && (
            <div style={{ marginTop: 16 }}>
              <h3>Shënimet e pacientëve</h3>
              {filtered.filter((a) => a.notes).map((a) => <p className="note" key={a.no}><b>{a.ref || `#${a.no}`} · {a.name}:</b> “{a.notes}”</p>)}
            </div>
          )}
        </section>
      )}

      {tab === "klientet" && (
        <section className="card">
          <div className="moduleTitle"><h2>Klientët e regjistruar</h2><span className="mu">{clients.length} klientë</span></div>
          <input placeholder="Kërko klient..." value={q} onChange={(e) => setQ(e.target.value)} />
          {!clients.length ? <div className="empty">Nuk ka klientë për këtë kërkim.</div> : (
            <div className="tableWrap"><table>
              <thead><tr><th>Emri</th><th>Email</th><th>Telefoni</th><th>Termine</th><th>Krijuar</th></tr></thead>
              <tbody>{clients.map((c) => (
                <tr key={c.id}>
                  <td><b>{c.name}</b></td><td>{c.email}</td><td>{c.phone || "—"}</td>
                  <td>{rep.appts.filter((a) => a.name.toLowerCase() === c.name.toLowerCase()).length}</td>
                  <td className="mu">—</td>
                </tr>
              ))}</tbody>
            </table></div>
          )}
        </section>
      )}

      {tab === "katalogu" && (
        <div className="panelGrid">
          <div className="card"><CatalogAdmin kind="doctor" title="Mjekët" /></div>
          <div className="card"><CatalogAdmin kind="service" title="Shërbimet & Çmimet" /></div>
        </div>
      )}

      {tab === "orari" && (
        <div className="panelGrid">
          <div className="card">
            <div className="moduleTitle"><h2>Orari i punës së klinikës</h2><Icon name="clock" size={18} /></div>
            <p className="mu" style={{ marginBottom: 14 }}>Orari përcakton ditët dhe orat që shfaqen në kalendarin e rezervimit. Lëre bosh për ditë mbyllur.</p>
            {settings.hours.map((w) => {
              const setH = (k, v) => setSettings({ ...settings, hours: settings.hours.map((x) => x.d === w.d ? { ...x, [k]: v } : x) });
              return (
                <div className="spread" key={w.d} style={{ padding: "8px 0", borderBottom: "1px solid var(--line)", alignItems: "center" }}>
                  <b style={{ minWidth: 90, color: "var(--navy)" }}>{w.n}</b>
                  <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                    <input aria-label={`${w.n} hapet`} type="number" min="0" max="23" style={{ width: 72, minHeight: 42, margin: 0 }} value={w.o ?? ""} placeholder="09" onChange={(e) => setH("o", e.target.value === "" ? null : e.target.value)} />
                    <span className="mu">–</span>
                    <input aria-label={`${w.n} mbyllet`} type="number" min="1" max="24" style={{ width: 72, minHeight: 42, margin: 0 }} value={w.c ?? ""} placeholder="18" onChange={(e) => setH("c", e.target.value === "" ? null : e.target.value)} />
                  </div>
                </div>
              );
            })}
            <button className="btn teal" style={{ marginTop: 16 }} disabled={busy} onClick={saveSettings}>{busy ? "Duke ruajtur..." : "Ruaj orarin"}</button>
          </div>

          <div className="card">
            <div className="moduleTitle"><h2>Disponueshmëria & Rezervimet</h2><Icon name="settings" size={18} /></div>
            <p className="mu" style={{ marginBottom: 14 }}>Rregulla për kalendarin dhe konfirmimin automatik.</p>
            <div className="field"><label>Sa ditë përpara mund të rezervohet</label>
              <input type="number" min="7" max="60" value={settings.availability.advanceDays} onChange={(e) => setSettings({ ...settings, availability: { ...settings.availability, advanceDays: e.target.value } })} />
            </div>
            <div className="field"><label>Maksimumi i pacientëve për një orë të një mjeku (1 = pa mbivendosje)</label>
              <input type="number" min="1" max="5" value={settings.availability.maxPerSlot} onChange={(e) => setSettings({ ...settings, availability: { ...settings.availability, maxPerSlot: e.target.value } })} />
            </div>
            <label className="check"><input type="checkbox" checked={!!settings.availability.autoApprove}
              onChange={(e) => setSettings({ ...settings, availability: { ...settings.availability, autoApprove: e.target.checked } })} />
              <span><b>Aprovim automatik</b><br /><span className="mu">Terminet konfirmohen menjëherë pa pritje të aprovimit manual</span></span></label>
            <button className="btn teal" disabled={busy} onClick={saveSettings}>{busy ? "Duke ruajtur..." : "Ruaj rregullat"}</button>
            <div className="card" style={{ marginTop: 16, background: "var(--bg-soft)", boxShadow: "none" }}>
              <b>Orari i ditës së sotme</b>
              <p className="mu">{WEEK.find((w) => w.d === new Date().getDay())?.n}: {settings.hours.find((w) => w.d === new Date().getDay())?.o == null ? "Mbyllur" : `${settings.hours.find((w) => w.d === new Date().getDay()).o}:00 – ${settings.hours.find((w) => w.d === new Date().getDay()).c}:00`}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
