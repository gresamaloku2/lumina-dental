"use client";
import { useEffect, useState } from "react";
import { dayHours } from "../lib/data";

export default function OpenNow() {
  const [s, setS] = useState("");
  useEffect(() => {
    const t = () => {
      const now = new Date();
      const w = dayHours(now.getDay());
      const h = now.getHours() + now.getMinutes() / 60;
      if (!w || w.o == null) return setS("Mbyllur sot · hapet nesër");
      if (h >= w.o && h < w.c) return setS(`Hapur tani · deri në ${String(w.c).padStart(2, "0")}:00`);
      if (h < w.o) return setS(`Hapet sot në ${String(w.o).padStart(2, "0")}:00`);
      setS("Mbyllur për sot");
    };
    t(); const id = setInterval(t, 60000); return () => clearInterval(id);
  }, []);
  if (!s) return null;
  const open = s.startsWith("Hapur");
  return <p className={`pill ${open ? "go" : "stop"}`}>{s}</p>;
}
