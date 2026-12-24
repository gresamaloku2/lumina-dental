import { loadCatalog } from "../../../lib/catalog";
import Link from "next/link";
import { notFound } from "next/navigation";
import Photo from "../../../components/Photo";
import { Icon } from "../../../components/Icons";
import { doctor, duration, euro, service } from "../../../lib/data";

export default async function Sherbim({ params }) {
  await loadCatalog();
  const s = service((await params).id);
  if (!s) notFound();
  return (
    <section className="section">
      <Link href="/sherbimet" className="back">← Të gjitha shërbimet</Link>
      <span className="eyebrow">{s.cat}</span>
      <h1 className="h1">{s.name}</h1>
      <p className="lead">{s.short}</p>
      <div className="photo detailShot" style={{ marginBottom: 18 }}><Photo src={s.photo} alt={s.name} /></div>
      <div className="grid2">
        <div className="card">
          <div className="grid2" style={{ gap: 10, marginBottom: 16 }}>
            <div className="card" style={{ boxShadow: "none", background: "var(--bg-soft)" }}>
              <span className="mu" style={{ fontSize: ".8rem" }}>Çmimi</span>
              <b style={{ fontSize: "1.3rem", color: "var(--navy)" }}>{euro(s.price)}</b>
            </div>
            <div className="card" style={{ boxShadow: "none", background: "var(--bg-soft)" }}>
              <span className="mu" style={{ fontSize: ".8rem" }}>Kohëzgjatja e vlerësuar</span>
              <b style={{ fontSize: "1.3rem", color: "var(--navy)" }}>{duration(s.min)}</b>
            </div>
          </div>
          <h3>Përshkrimi</h3>
          <p className="mu">{s.long}</p>
          <h3 style={{ marginTop: 20 }}>Si zhvillohet vizita</h3>
          <div style={{ display: "grid", gap: 10, marginTop: 10 }}>
            {(s.steps || []).map((step, i) => (
              <div className="item" key={i} style={{ alignItems: "flex-start" }}>
                <div className="stepNum">{i + 1}</div>
                <p style={{ margin: 0 }}>{step}</p>
              </div>
            ))}
          </div>
          {s.tip && <div className="card" style={{ marginTop: 16, background: "var(--teal-soft)", border: 0, boxShadow: "none" }}><b>Këshillë nga mjeku</b><p className="mu">{s.tip}</p></div>}
        </div>
        <div className="card">
          <h3>Specialistët për këtë trajtim</h3>
          <div style={{ display: "grid", gap: 10, marginTop: 12 }}>
            {s.docs.map((id) => {
              const d = doctor(id);
              return d && (
                <Link key={id} href={`/rezervo?s=${s.id}&m=${d.id}`} className="item card link" style={{ boxShadow: "none", padding: 12 }}>
                  <div className="photo doctorShot"><Photo src={d.photo} alt={d.name} /></div>
                  <div><b>{d.name}</b><p className="mu">{d.role}</p></div>
                  <span className="more" style={{ marginLeft: "auto" }}>→</span>
                </Link>
              );
            })}
          </div>
          <Link href={`/rezervo?s=${s.id}`} className="btn teal" style={{ marginTop: 18 }}>Rezervo tani</Link>
          <p className="mu" style={{ marginTop: 10 }}><Icon name="shield" size={14} /> Pagesa bëhet në klinikë. Rezervimi është falas.</p>
        </div>
      </div>
    </section>
  );
}
