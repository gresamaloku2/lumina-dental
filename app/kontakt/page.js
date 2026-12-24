import HoursTable from "../../components/HoursTable";
import Photo from "../../components/Photo";
import { Icon } from "../../components/Icons";
import { CLINIC, PHOTOS } from "../../lib/data";

export const metadata = { title: "Kontakt dhe orari" };

export default function Kontakt() {
  const tel = `tel:${CLINIC.phone.replace(/\s/g, "")}`;
  return (
    <>
      <span className="eyebrow">Na kontakto</span>
      <h1 className="h1">Kontakt dhe orari</h1>
      <p className="lead">Jemi këtu për pyetje, urgjenca dhe rezervime. Na vizitoni ose na shkruani direkt.</p>
      <div className="grid2">
        <div className="card">
          <h2 style={{ marginTop: 0 }}>Të dhënat e klinikës</h2>
          <div className="item"><div className="roleIcon" style={{ margin: 0 }}><Icon name="pin" size={20} /></div><div><b>Adresa</b><p className="mu">{CLINIC.address}</p></div></div>
          <div className="item" style={{ marginTop: 12 }}><div className="roleIcon" style={{ margin: 0 }}><Icon name="phone" size={20} /></div><div><b>Telefoni</b><p className="mu"><a href={tel}>{CLINIC.phone}</a></p></div></div>
          <div className="item" style={{ marginTop: 12 }}><div className="roleIcon" style={{ margin: 0 }}><Icon name="mail" size={20} /></div><div><b>Email</b><p className="mu">{CLINIC.email}</p></div></div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 18 }}>
            <a className="btn teal small" href={tel}>Thirr tani</a>
            <a className="btn wa small" href={`https://wa.me/${CLINIC.wa}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a className="btn alt small" href={CLINIC.maps} target="_blank" rel="noopener noreferrer">Hap në hartë</a>
          </div>
        </div>
        <div>
          <div className="card">
            <h2 style={{ marginTop: 0 }}>Orari i punës</h2>
            <HoursTable />
            <p className="mu" style={{ marginTop: 10 }}>Për urgjenca jashtë orarit: thirr 112.</p>
          </div>
          <div className="photo" style={{ height: 150, marginTop: 16 }}><Photo src={PHOTOS.clinic} alt="Klinika Lumina Dental" /></div>
        </div>
      </div>
    </>
  );
}
