import Link from "next/link";

export default function NotFound() {
  return (
    <div className="card" style={{maxWidth:560,margin:'40px auto',textAlign:'center'}}>
      <span className="eyebrow" style={{justifyContent:'center'}}>Gabim 404</span>
      <h1 className="h1">Faqja nuk u gjet</h1>
      <p className="mu">Adresa që kërkuat nuk ekziston ose është zhvendosur.</p>
      <Link href="/" className="btn" style={{width:'auto'}}>Kthehu në ballinë</Link>
    </div>
  );
}
