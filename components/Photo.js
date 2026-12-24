"use client";
import { useState } from "react";

export default function Photo({ src, alt, className = "", fallback = "/dental-fallback.svg" }) {
  const [s, setS] = useState(src || fallback);
  return <img src={s} alt={alt} className={className} loading="lazy" onError={() => { if (s !== fallback) setS(fallback); }} />;
}
