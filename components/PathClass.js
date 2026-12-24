"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function PathClass() {
  const path = usePathname();
  useEffect(() => {
    document.body.classList.toggle("adminPage", path.startsWith("/admin"));
    return () => document.body.classList.remove("adminPage");
  }, [path]);
  return null;
}
