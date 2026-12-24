import { randomBytes, scryptSync, timingSafeEqual, createHmac } from "node:crypto";
import { cookies } from "next/headers";

const prod = process.env.NODE_ENV === "production";
let ready;
async function connect() {
  let q;
  if (process.env.DATABASE_URL) {
    const { neon } = await import("@neondatabase/serverless");
    const sql = neon(process.env.DATABASE_URL);
    q = (t, p = []) => sql.query(t, p);
  } else {
    if (process.env.VERCEL) throw new Error("Mungon DATABASE_URL");
    const { PGlite } = await import("@electric-sql/pglite");
    const db = new PGlite("./.data");
    // PGlite ekzekuton një komandë SQL për query; ndaj i ndajmë me kujdes.
    q = async (t, p = []) => {
      const stmts = t.split(/;\s*(?![^()]*\))/).map((x) => x.trim()).filter(Boolean);
      let out = [];
      for (const st of stmts) out = (await db.query(st, p)).rows;
      return out;
    };
  }
  await q(`create table if not exists users(
    id serial primary key,
    name text not null,
    email text unique not null,
    phone text not null default '',
    pass text not null,
    role text not null default 'client',
    avatar text not null default '',
    notify_email boolean not null default true,
    notify_wa boolean not null default true,
    privacy boolean not null default false
  )`);
  await q(`create table if not exists appts(
    no serial primary key,
    user_id int not null references users(id),
    sid text, did text, dk text, dl text, h text,
    start_ms bigint,
    name text, phone text, email text not null default '',
    notes text, first boolean,
    status text not null default 'pending',
    ref text not null default '',
    completed boolean not null default false
  )`);
  await q(`create table if not exists catalog(id text primary key, kind text not null, data jsonb not null, active boolean not null default true)`);
  await q(`create table if not exists settings(key text primary key, value text not null)`);
  // Migrime për databaza ekzistuese — para indekseve që varen nga kolonat e reja
  for (const st of [
    `alter table users add column if not exists avatar text not null default ''`,
    `alter table users add column if not exists notify_email boolean not null default true`,
    `alter table users add column if not exists notify_wa boolean not null default true`,
    `alter table users add column if not exists privacy boolean not null default false`,
    `alter table appts add column if not exists email text not null default ''`,
    `alter table appts add column if not exists ref text not null default ''`,
    `alter table appts add column if not exists completed boolean not null default false`,
  ]) await q(st);
  await q(`create unique index if not exists appts_slot on appts(did,dk,h) where status in ('pending','approved')`);
  await q(`create unique index if not exists appts_ref on appts(ref) where ref <> ''`);

  const { ADMIN_EMAIL: e, ADMIN_PASSWORD: p } = process.env;
  if (e && p) await q(`insert into users(name,email,pass,role) values('Administrator',$1,$2,'admin') on conflict(email) do update set pass=excluded.pass, role='admin'`, [e.toLowerCase(), hash(p)]);

  const ce = String(process.env.CLIENT_EMAIL || "pacienti@luminadental.example").trim().toLowerCase();
  const cp = String(process.env.CLIENT_PASSWORD || "klient2026");
  if (ce && cp) await q(`insert into users(name,email,phone,pass,role) values('Klienti Demo',$1,'',$2,'client') on conflict(email) do update set pass=excluded.pass, role='client'`, [ce, hash(cp)]);
  return q;
}
export async function db(text, params) {
  ready ||= connect().catch((e) => { ready = null; throw e; });
  return (await ready)(text, params);
}
export function hash(pw, salt = randomBytes(16).toString("hex")) {
  return `${salt}:${scryptSync(pw, salt, 64).toString("hex")}`;
}
export const verify = (pw, stored) => {
  if (!stored || !stored.includes(":")) return false;
  try { return timingSafeEqual(Buffer.from(hash(pw, stored.split(":")[0])), Buffer.from(stored)); } catch { return false; }
};
export const bookingRef = () => `LD-${randomBytes(3).toString("hex").toUpperCase()}`;
export const adminConfigured = () => !!(process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD);

export async function getSetting(key, fallback) {
  const rows = await db("select value from settings where key=$1", [key]);
  if (!rows.length) return fallback;
  try { return JSON.parse(rows[0].value); } catch { return fallback; }
}
export async function setSetting(key, value) {
  await db("insert into settings(key,value) values($1,$2) on conflict(key) do update set value=excluded.value", [key, JSON.stringify(value)]);
}

function sign(v) {
  const key = process.env.SESSION_SECRET || (process.env.VERCEL ? null : "vetem-per-zhvillim");
  if (!key) throw new Error("Mungon SESSION_SECRET");
  return createHmac("sha256", key).update(v).digest("hex");
}
export async function setSession(id) {
  const c = await cookies();
  if (!id) return c.delete("sid");
  const v = `${id}.${Date.now() + 7 * 864e5}`;
  c.set("sid", `${v}.${sign(v)}`, { httpOnly: true, sameSite: "lax", secure: prod && !!process.env.VERCEL, path: "/", maxAge: 7 * 86400 });
}
export async function currentUser() {
  const [id, exp, mac] = ((await cookies()).get("sid")?.value || "").split(".");
  if (!mac || mac !== sign(`${id}.${exp}`) || Date.now() > +exp) return null;
  return (await db("select id,name,email,phone,role,avatar,notify_email,notify_wa,privacy from users where id=$1", [id]))[0] || null;
}
export const fail = (error, status = 400) => Response.json({ error }, { status });
export const safe = (fn) => async (req) => {
  try { return await fn(req); } catch (e) { console.error(e); return fail("Gabim në server. Provo përsëri.", 500); }
};
