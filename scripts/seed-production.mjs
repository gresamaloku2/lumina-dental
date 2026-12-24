import { readFileSync } from "node:fs";
import { randomBytes, scryptSync } from "node:crypto";
import { neon } from "@neondatabase/serverless";

const envFile = process.argv[2] || ".env.production.local";
const envText = readFileSync(envFile, "utf8");
for (const line of envText.split(/\r?\n/)) {
  if (!line || line.startsWith("#") || !line.includes("=")) continue;
  const i = line.indexOf("=");
  const key = line.slice(0, i).trim();
  let value = line.slice(i + 1).trim();
  if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1, -1);
  if (!process.env[key]) process.env[key] = value;
}

if (!process.env.DATABASE_URL) throw new Error("Mungon DATABASE_URL");
const sql = neon(process.env.DATABASE_URL);
const query = (text, params = []) => sql.query(text, params);

const hash = (password) => {
  const salt = randomBytes(16).toString("hex");
  return `${salt}:${scryptSync(password, salt, 64).toString("hex")}`;
};

await query(`create table if not exists users(
  id serial primary key, name text not null, email text unique not null,
  phone text not null default '', pass text not null,
  role text not null default 'client', avatar text not null default '',
  notify_email boolean not null default true, notify_wa boolean not null default true,
  privacy boolean not null default false
)`);
await query(`create table if not exists appts(
  no serial primary key, user_id int not null references users(id),
  sid text, did text, dk text, dl text, h text, start_ms bigint,
  name text, phone text, email text not null default '', notes text, first boolean,
  status text not null default 'pending', ref text not null default '', completed boolean not null default false
)`);
await query("create unique index if not exists appts_ref on appts(ref) where ref <> ''");

const patients = [
  ["Arta Krasniqi", "arta.krasniqi@example.com", "044123456"],
  ["Bleron Dervishi", "bleron.dervishi@example.com", "045234567"],
  ["Donika Shala", "donika.shala@example.com", "049345678"],
  ["Erjon Ahmeti", "erjon.ahmeti@example.com", "044456789"],
  ["Fatmira Rexha", "fatmira.rexha@example.com", "048567890"],
  ["Genc Hoxha", "genc.hoxha@example.com", "045678901"],
  ["Hana Berisha", "hana.berisha@example.com", "049789012"],
  ["Ilir Bytyqi", "ilir.bytyqi@example.com", "044890123"],
  ["Jeta Morina", "jeta.morina@example.com", "045901234"],
  ["Korab Aliu", "korab.aliu@example.com", "049012345"],
  ["Lirije Beqiri", "lirije.beqiri@example.com", "044102938"],
  ["Mergim Musa", "mergim.musa@example.com", "045203849"]
];

const userIds = new Map();
for (const [name, email, phone] of patients) {
  const rows = await query(`insert into users(name,email,phone,pass,role)
    values($1,$2,$3,$4,'client') on conflict(email) do update set
    name=excluded.name, phone=excluded.phone, role='client'
    returning id`, [name, email, phone, hash("Klient123")]);
  userIds.set(email, rows[0].id);
}

const demoEmail = "pacienti@luminadental.example";
const demoRows = await query(`insert into users(name,email,phone,pass,role)
  values('Arta Krasniqi',$1,'044123456',$2,'client') on conflict(email) do update set
  name=excluded.name, phone=excluded.phone, role='client' returning id`,
  [demoEmail, hash("klient2026")]);
userIds.set(demoEmail, demoRows[0].id);

const appts = [
  [0,"s1","d1","2026-12-21","21 Dhjetor 2026","09:00","pending","Kontrolli i parë për dhimbje të dhëmbit."],
  [1,"s2","d3","2026-12-22","22 Dhjetor 2026","10:00","completed","Pastrim periodik i gjashtëmujor."],
  [2,"s3","d1","2026-12-23","23 Dhjetor 2026","11:00","approved","Mbushje në dhëmbin 36."],
  [3,"s5","d3","2026-12-24","24 Dhjetor 2026","12:00","approved","Zbardhim profesional."],
  [4,"s4","d2","2026-12-25","25 Dhjetor 2026","09:00","pending","Vazhdim trajtimi i kanalit."],
  [5,"s6","d4","2026-12-28","28 Dhjetor 2026","10:00","approved","Kurora dentare qeramike."],
  [6,"s8","d4","2026-12-29","29 Dhjetor 2026","11:00","pending","Konsultë për implant."],
  [7,"s9","d3","2026-12-30","30 Dhjetor 2026","14:00","approved","Kontroll ortodontik."],
  [8,"s12","d2","2027-01-02","2 Janar 2027","09:00","pending","Ekstraksion i mendjes."],
  [9,"s2","d1","2027-01-04","4 Janar 2027","10:00","approved","Pastrim profesional."],
  [10,"s3","d2","2027-01-05","5 Janar 2027","12:00","pending","Mbushje kompozit."],
  [11,"s11","d2","2027-01-07","7 Janar 2027","14:00","rejected","Kirurgji orale - kërkesa u refuzua."],
  [0,"s5","d1","2027-01-08","8 Janar 2027","09:00","pending","Zbardhim i planifikuar."],
  [1,"s10","d3","2027-01-09","9 Janar 2027","10:00","approved","Konsultë për faseta."],
  [2,"s7","d4","2027-01-11","11 Janar 2027","11:00","pending","Vlerësim për urë dentare."],
  [3,"s1","d4","2027-01-12","12 Janar 2027","12:00","approved","Kontroll i përgjithshëm."],
  [4,"s6","d3","2027-01-13","13 Janar 2027","09:00","pending","Vendosje kurore."],
  [5,"s4","d2","2027-01-14","14 Janar 2027","10:00","approved","Trajtim kanali."],
  [6,"s2","d3","2027-01-15","15 Janar 2027","11:00","cancelled","Anuluar nga pacienti."],
  [7,"s9","d3","2027-01-18","18 Janar 2027","14:00","pending","Kontroll aparati."],
  [8,"s8","d4","2027-01-20","20 Janar 2027","09:00","approved","Implant dentar - faza konsultuese."],
  [9,"s12","d1","2027-01-21","21 Janar 2027","10:00","completed","Ekstraksion i kryer."],
  [10,"s5","d3","2027-01-22","22 Janar 2027","12:00","approved","Zbardhim estetik."],
  [11,"s1","d1","2027-01-25","25 Janar 2027","09:00","pending","Kontroll i ri."]
];

for (let i = 0; i < appts.length; i++) {
  const [patientIndex, sid, did, dk, dl, h, status, notes] = appts[i];
  const [name, email, phone] = patients[patientIndex];
  const userId = userIds.get(email);
  const startMs = new Date(`${dk}T${h}:00+01:00`).getTime();
  if (!Number.isFinite(startMs)) throw new Error(`Timestamp i pavlefshëm: ${dk} ${h}`);
  const ref = `LD-DEMO${String(i + 1).padStart(2, "0")}`;
  await query(`insert into appts
    (user_id,sid,did,dk,dl,h,start_ms,name,phone,email,notes,first,status,ref,completed)
    values($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)
    on conflict(ref) where ref <> '' do update set
    user_id=excluded.user_id, sid=excluded.sid, did=excluded.did, dk=excluded.dk,
    dl=excluded.dl, h=excluded.h, start_ms=excluded.start_ms, name=excluded.name,
    phone=excluded.phone, email=excluded.email, notes=excluded.notes,
    first=excluded.first, status=excluded.status, completed=excluded.completed`,
    [userId, sid, did, dk, dl, h, startMs, name, phone, email, notes, i < 12, status, ref, status === "completed"]);
}

console.log(`Seeduar: ${patients.length + 1} pacientë dhe ${appts.length} termine demo.`);
