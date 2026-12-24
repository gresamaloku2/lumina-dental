import Link from "next/link";
import { CLINIC } from "../lib/data";
import { Icon } from "./Icons";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footerIn">
        <div>
          <div className="brand footBrand"><span className="logo"><Icon name="logo" size={22} /></span><span>{CLINIC.name}<small>Klinikë Dentare · Prishtinë</small></span></div>
          <p className="mu">{CLINIC.tagline} Kujdes dentar modern, me teknologji digjitale dhe ekip të përvojësuar.</p>
          <p className="mu">📍 {CLINIC.address}</p>
          <p className="mu">📞 <a href={`tel:${CLINIC.phone.replace(/\s/g, "")}`}>{CLINIC.phone}</a> · ✉️ {CLINIC.email}</p>
          <div className="socials" aria-label="Rrjetet sociale">
            <a href={CLINIC.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><svg viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.3 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .3-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.3-1-.4-2.2-.1-1.3-.1-1.7-.1-4.9s0-3.6.1-4.9c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.3 2.2-.4 1.3-.1 1.7-.1 4.9-.1Zm0 2.2c-3.1 0-3.5 0-4.7.1-1 0-1.5.2-1.9.3-.5.2-.8.4-1.1.7-.3.3-.5.6-.7 1.1-.1.4-.3.9-.3 1.9-.1 1.2-.1 1.6-.1 4.7s0 3.5.1 4.7c0 1 .2 1.5.3 1.9.2.5.4.8.7 1.1.3.3.6.5 1.1.7.4.1.9.3 1.9.3 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c1 0 1.5-.2 1.9-.3.5-.2.8-.4 1.1-.7.3-.3.5-.6.7-1.1.1-.4.3-.9.3-1.9.1-1.2.1-1.6.1-4.7s0-3.5-.1-4.7c0-1-.2-1.5-.3-1.9-.2-.5-.4-.8-.7-1.1-.3-.3-.6-.5-1.1-.7-.4-.1-.9-.3-1.9-.3-1.2-.1-1.6-.1-4.7-.1Zm0 3.7a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8Zm0 2.2a2.7 2.7 0 1 0 0 5.4 2.7 2.7 0 0 0 0-5.4Zm5.1-2.9a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3Z"/></svg></a>
            <a href={CLINIC.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.3-1.5 1.6-1.5h1.6V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.2v2.2H7.6V13h2.7v8h3.2Z"/></svg></a>
            <a href={CLINIC.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><svg viewBox="0 0 24 24"><path d="M6.9 8.6H3.8V21h3.1V8.6ZM5.3 3.3a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM20.2 14.1c0-3.3-1.8-4.9-4.1-4.9-1.9 0-2.8 1-3.2 1.8V8.6H9.8V21h3.1v-6.7c0-1.7.8-2.7 2.2-2.7s2.1 1 2.1 2.7V21h3V14.1Z"/></svg></a>
          </div>
        </div>
        <div>
          <b className="footTitle">Navigimi</b>
          <div className="footLinks">
            <Link href="/">Ballina</Link>
            <Link href="/sherbimet">Shërbimet</Link>
            <Link href="/mjeket">Mjekët</Link>
            <Link href="/rezervo">Rezervo termin</Link>
            <Link href="/triazh">Triazh urgjence</Link>
            <Link href="/kontakt">Kontakt dhe orari</Link>
          </div>
        </div>
        <div>
          <b className="footTitle">Llogaria</b>
          <div className="footLinks">
            <Link href="/hyr">Hyrje klienti / Regjistrim</Link>
            <Link href="/terminet">Terminet e mia</Link>
            <Link href="/profil">Profili im</Link>
            <Link href="/admin/hyr">Paneli i administratorit</Link>
          </div>
        </div>
      </div>
      <div className="footerBottom">
        <span>© {new Date().getFullYear()} {CLINIC.name}. Të gjitha të drejtat e rezervuara.</span>
        <span>PWA · Rezervim online · Menaxhim klinike</span>
      </div>
    </footer>
  );
}
