"use client";
import { useEffect, useState } from "react";
import { Icon } from "./Icons";

export default function InstallPWA() {
  const [prompt, setPrompt] = useState(null);
  const [hide, setHide] = useState(false);
  useEffect(() => {
    const onPrompt = (e) => { e.preventDefault(); setPrompt(e); };
    window.addEventListener("beforeinstallprompt", onPrompt);
    const installed = () => { setPrompt(null); setHide(true); };
    window.addEventListener("appinstalled", installed);
    if (window.matchMedia("(display-mode: standalone)").matches) setHide(true);
    return () => { window.removeEventListener("beforeinstallprompt", onPrompt); window.removeEventListener("appinstalled", installed); };
  }, []);
  if (!prompt || hide) return null;
  return (
    <div className="installBar" role="region" aria-label="Instalo aplikacionin">
      <span className="logo" style={{ width: 38, height: 38, borderRadius: 11 }}><Icon name="logo" size={20} /></span>
      <div><b>Instalo Lumina Dental</b><span>Qasje e shpejtë, si aplikacion nativ</span></div>
      <button className="btn" onClick={async () => { await prompt.prompt(); await prompt.userChoice; setPrompt(null); }}>Instalo</button>
      <button className="x" aria-label="Mbyll" onClick={() => setHide(true)}>×</button>
    </div>
  );
}
