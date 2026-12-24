"use client";
import { useEffect, useState } from "react";
import { WEEK } from "../lib/data";

export default function HoursTable({ hours = WEEK }) {
  const [today, setToday] = useState(-1);
  useEffect(() => setToday(new Date().getDay()), []);
  return (
    <div className="hoursFlush">
      {hours.map((w) => (
        <div className={`hrow ${w.d === today ? "today" : ""}`} key={w.d}>
          <span>{w.n}</span>
          <span>{w.o == null || w.c == null ? "Mbyllur" : `${String(w.o).padStart(2, "0")}:00 – ${String(w.c).padStart(2, "0")}:00`}</span>
        </div>
      ))}
    </div>
  );
}
