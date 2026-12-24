import ServicesList from "../../components/ServicesList";

export const metadata = { title: "Shërbimet" };

export default function Sherbimet() {
  return (
    <section className="section">
      <span className="eyebrow">Katalogu i trajtimeve</span>
      <h1 className="h1">Shërbimet tona</h1>
      <p className="lead">12 shërbime stomatologjike me standarde të larta profesionale. Shiko detajet, çmimin kur është i konfiguruar dhe rezervo menjëherë.</p>
      <ServicesList />
    </section>
  );
}
