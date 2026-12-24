import { loadCatalog } from "../../lib/catalog";
import Link from "next/link";
import Photo from "../../components/Photo";
import { Icon } from "../../components/Icons";
import { DOCTORS, WEEK } from "../../lib/data";

export const metadata = { title: "Mjekët tanë" };

export default async function Mjeket() {
  await loadCatalog();
  return (
    <>
      <span className="eyebrow">Ekipi mjekësor</span>
      <h1 className="h1">Mjekët tanë</h1>
      <p className="lead">Ekip i përvojësuar, me specializime të ndryshme dhe kohë për secilin pacient. Zgjidh specialistin që i përshtatet nevojës tënde.</p>
      <div className="grid2" style={{ marginTop: 16 }}>
        {DOCTORS.map((d) => (
          <div className="card" key={d.id}>
            <div className="item" style={{ alignItems: "flex-start" }}>
              <div className="photo doctorBig" style={{ width: 92, height: 92 }}><Photo src={d.photo} alt={d.name} /></div>
              <div>
                <span className="badge">{d.years} vjet përvojë</span>
                <h3 style={{ margin: "8px 0 2px" }}>{d.name}</h3>
                <p className="mu">{d.role}</p>
              </div>
            </div>
            <p style={{ marginTop: 14 }}>{d.bio}</p>
            <p className="mu" style={{ marginTop: 10 }}><Icon name="pin" size={14} /> {WEEK.filter((w) => d.days.includes(w.d)).map((w) => w.n).join(", ")} · 🗣️ {d.langs}</p>
            <Link href={`/rezervo?m=${d.id}`} className="btn teal" style={{ marginTop: 14 }}>Rezervo me {d.name.replace("Dr. ", "")}</Link>
          </div>
        ))}
      </div>
    </>
  );
}
