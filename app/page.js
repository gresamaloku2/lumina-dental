import { loadCatalog } from "../lib/catalog";
import Link from "next/link";
import OpenNow from "../components/OpenNow";
import HoursTable from "../components/HoursTable";
import Photo from "../components/Photo";
import { Icon } from "../components/Icons";
import { ADVANTAGES, CLINIC, DOCTORS, FAQ, PHOTOS, REVIEWS, SERVICES, STATS, duration, euro, initials } from "../lib/data";

export default async function Home() {
  await loadCatalog();
  const tel = `tel:${CLINIC.phone.replace(/\s/g, "")}`;
  const featured = ["s1", "s2", "s5", "s8"].map((id) => SERVICES.find((s) => s.id === id)).filter(Boolean);
  return (
    <>
      <section className="hero">
        <Photo src={PHOTOS.hero} alt="Ambienti modern i Lumina Dental" className="heroPhoto" />
        <div className="heroInner">
          <span className="eyebrow">Klinikë Dentare Premium · Prishtinë</span>
          <div><OpenNow /></div>
          <h1>Buzëqeshja juaj, <em>prioriteti ynë.</em></h1>
          <p>Kujdes dentar modern me teknologji digjitale, çmime transparente dhe ekip specialistësh që kujdesen për çdo detaj. Rezervoni terminin online, pa pritje dhe pa telefonata.</p>
          <div className="heroBtns">
            <Link href="/rezervo" className="btn teal">REZERVO TERMININ</Link>
            <Link href="/sherbimet" className="btn ghostw">SHIKO SHËRBIMET</Link>
          </div>
          <div className="heroStats">
            {STATS.map(([v, l]) => (<div key={l}><b>{v}</b><span>{l}</span></div>))}
          </div>
        </div>
        <div className="heroCard">
          <b>Konfirmim i menjëhershëm</b>
          <span>Kodi unik i rezervimit dhe menaxhim i terminit nga aplikacioni.</span>
        </div>
      </section>

      <section className="section">
        <div className="sectionHead">
          <div><span className="eyebrow">Shërbime të kërkuara</span><h2>Trajtimet më të vizituara</h2><p className="mu">Zgjidhni shërbimin, mjekun dhe orën që ju përshtatet.</p></div>
          <Link href="/sherbimet" className="more">Shiko të 12 shërbimet →</Link>
        </div>
        <div className="grid2">
          {featured.map((s) => (
            <Link key={s.id} href={`/sherbimet/${s.id}`} className="card link serviceCard">
              <div className="photo serviceShot"><Photo src={s.photo} alt={s.name} /></div>
              <div className="body">
                <div className="spread"><h3 style={{ margin: 0 }}>{s.name}</h3><span className="price">{euro(s.price)}</span></div>
                <p className="mu">{s.short}</p>
                <div className="foot">
                  <span className="tag"><Icon name="clock" size={15} /> {duration(s.min)}</span>
                  <span className="more">Detajet →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="sectionHead"><div><span className="eyebrow">Pse ne</span><h2>Pse të zgjidhni Lumina Dental</h2></div></div>
        <div className="grid4">
          {ADVANTAGES.map(([t, d], i) => (
            <div className="card" key={t}>
              <div className="roleIcon"><Icon name={["shield", "clock", "check", "sparkle"][i]} size={22} /></div>
              <h3>{t}</h3>
              <p className="mu">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="sectionHead">
          <div><span className="eyebrow">Ekipi mjekësor</span><h2>Specialistët tanë</h2><p className="mu">Përvojë, specializim dhe qasje njerëzore në çdo vizitë.</p></div>
          <Link href="/mjeket" className="more">Të gjithë mjekët →</Link>
        </div>
        <div className="grid4">
          {DOCTORS.map((d) => (
            <div className="card" key={d.id}>
              <div className="photo doctorBig" style={{ marginBottom: 12 }}><Photo src={d.photo || PHOTOS.doctor[d.id]} alt={d.name} /></div>
              <h3>{d.name}</h3>
              <p className="mu">{d.role}</p>
              <p className="mu" style={{ fontSize: ".84rem" }}>{d.years} vjet përvojë · {d.langs}</p>
              <Link href={`/rezervo?m=${d.id}`} className="btn alt small" style={{ width: "100%", marginTop: 12 }}>Rezervo me mjekun</Link>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="sectionHead"><div><span className="eyebrow">Pacientët tanë</span><h2>Çfarë thonë ata</h2></div></div>
        <div className="grid2">
          {REVIEWS.map(([n, t]) => (
            <div className="card" key={n}>
              <p className="stars">★★★★★</p>
              <p style={{ fontSize: ".98rem" }}>“{t}”</p>
              <p className="mu" style={{ marginTop: 12, fontWeight: 700, color: "var(--navy)" }}>{n}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="sectionHead">
          <div><span className="eyebrow">Vizita jote</span><h2>Orari, lokacioni dhe kontakti</h2></div>
        </div>
        <div className="grid2">
          <div className="card">
            <h3>Orari i punës</h3>
            <HoursTable />
          </div>
          <div className="card">
            <h3>Na gjeni</h3>
            <p className="mu">📍 {CLINIC.address}</p>
            <p className="mu">📞 <a href={tel}>{CLINIC.phone}</a></p>
            <p className="mu">✉️ {CLINIC.email}</p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 14 }}>
              <a className="btn teal small" href="/rezervo">Rezervo termin</a>
              <a className="btn alt small" href={CLINIC.maps} target="_blank" rel="noopener noreferrer">Hap në hartë</a>
              <a className="btn alt small" href={`https://wa.me/${CLINIC.wa}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            </div>
            <div className="photo" style={{ marginTop: 14, height: 140 }}><Photo src={PHOTOS.clinic} alt="Klinika Lumina Dental" /></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="sectionHead"><div><span className="eyebrow">Pyetje të shpeshta</span><h2>Pyetje që na bëhen shpesh</h2></div></div>
        <div className="card" style={{ padding: "6px 20px" }}>
          {FAQ.map(([q, a]) => (<details key={q} style={{ borderBottom: "1px solid var(--line)", padding: "12px 0" }}><summary style={{ cursor: "pointer", fontWeight: 700, color: "var(--navy)" }}>{q}</summary><p className="mu">{a}</p></details>))}
        </div>
      </section>

      <div className="cta">
        <span className="eyebrow center" style={{ color: "#83ece4" }}>Gati për vizitë?</span>
        <h2>Buzëqeshja juaj fillon me një termin</h2>
        <p>Shiko oraret e lira dhe rezervo në pak sekonda. Termini ruhet automatikisht në llogarinë tuaj.</p>
        <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/rezervo" className="btn teal">REZERVO TERMININ</Link>
          <a href={tel} className="btn ghostw">{CLINIC.phone}</a>
        </div>
      </div>
    </>
  );
}
