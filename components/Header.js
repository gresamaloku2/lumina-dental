"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CLINIC } from "../lib/data";
import { Icon } from "./Icons";

const LINKS = [
  { href: "/sherbimet", label: "Shërbimet" },
  { href: "/mjeket", label: "Mjekët" },
  { href: "/triazh", label: "Triazh" },
  { href: "/kontakt", label: "Kontakt" },
];

export default function Header() {
  const path = usePathname();
  const [role, setRole] = useState(null);
  useEffect(() => {
    fetch("/api/auth").then((r) => r.json()).then((d) => setRole(d?.user?.role || null)).catch(() => {});
  }, [path]);
  const on = (h) => (h === "/" ? path === "/" : path.startsWith(h));
  const accountHref = role === "admin" ? "/admin" : "/profil";
  const accountLabel = role === "admin" ? "Paneli Admin" : role === "client" ? "Profili" : "Hyr";

  return (
    <header className="topbar">
      <div className="topin">
        <Link href="/" className="brand">
          <span className="logo"><Icon name="logo" size={23} /></span>
          <span>{CLINIC.short}<small>Klinikë Dentare · Prishtinë</small></span>
        </Link>
        <nav className="links" aria-label="Menuja">
          {LINKS.map((l) => <Link key={l.href} href={l.href} className={on(l.href) ? "on" : ""}>{l.label}</Link>)}
          <Link href="/terminet" className={on("/terminet") ? "on" : ""}>Terminet</Link>
          <Link href={accountHref} className={on(accountHref) ? "on" : ""}>{accountLabel}</Link>
          {role === "admin" && <Link href="/admin/hyr" className="mu" style={{ fontSize: ".82rem" }}>Ndërro llogari</Link>}
        </nav>
        <div className="topActions">
          <Link href={accountHref} className="topGhost">{accountLabel}</Link>
          <Link href="/rezervo" className="topbtn">REZERVO TERMININ</Link>
        </div>
      </div>
    </header>
  );
}
