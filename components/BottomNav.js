"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "./Icons";

const ITEMS = [
  { href: "/", label: "BALLINA", icon: "home" },
  { href: "/sherbimet", label: "SHËRBIMET", icon: "grid" },
  { href: "/rezervo", label: "REZERVO", icon: "plus", center: true },
  { href: "/terminet", label: "TERMINET", icon: "calendar" },
  { href: "/profil", label: "PROFILI", icon: "user" },
];

export default function BottomNav() {
  const path = usePathname();
  if (path.startsWith("/admin")) return null;
  const on = (h) => (h === "/" ? path === "/" : path.startsWith(h));
  return (
    <div className="bottomNav" role="navigation" aria-label="Navigimi kryesor">
      <nav>
        {ITEMS.map((it) => {
          const active = on(it.href);
          return (
            <Link key={it.href} href={it.href} className={`bnItem ${it.center ? "bnCenter" : ""} ${active ? "on" : ""}`} aria-current={active ? "page" : undefined}>
              {it.center ? (
                <span className="bnFab"><Icon name={it.icon} size={26} /></span>
              ) : (
                <Icon name={it.icon} size={22} />
              )}
              <span>{it.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
