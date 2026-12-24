"use client";
import { applyCatalog } from "../lib/data";
export default function Catalog({ rows, children }) {
  applyCatalog(rows);
  return children;
}
