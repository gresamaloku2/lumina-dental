import { bookingRef, currentUser, db, fail, getSetting, safe } from "../../../lib/server";
import { loadCatalog } from "../../../lib/catalog";
import { dayKey, dayLabel, doctor, service, WEEK } from "../../../lib/data";

const slotsFor = (d, hours) => {
  const w = hours.find((x) => x.d === d.getDay());
  if (!w || w.o == null || w.c == null) return [];
  return Array.from({ length: Math.max(0, w.c - w.o) }, (_, i) => `${String(w.o + i).padStart(2, "0")}:00`);
};

const COLS = `no,sid,did,dk,dl,h,start_ms as "startMs",name,phone,email,notes,first,status,ref,completed`;
const ACTIVE = "status in ('pending','approved')";
const tz = (ms) => Date.parse(new Date(ms).toLocaleString("sv-SE", { timeZone: "Europe/Belgrade" }).replace(" ", "T") + "Z");

export const GET = safe(async () => {
  const u = await currentUser();
  if (!u) return fail("Duhet të kyçesh.", 401);
  const admin = u.role === "admin";
  const rows = await db(`select ${COLS} from appts ${admin ? "" : "where user_id=$1"} order by start_ms`, admin ? [] : [u.id]);
  const busy = await db(`select no,did,dk,h from appts where ${ACTIVE}`);
  const clients = admin ? await db("select id,name,email,phone from users where role='client' order by name") : [];
  const hours = await getSetting("hours", WEEK);
  const availability = await getSetting("availability", { advanceDays: 21, autoApprove: false });
  return Response.json({
    items: rows.map((r) => ({ ...r, startMs: Number(r.startMs) })),
    busy, clients, hours, availability,
  });
});

export const POST = safe(async (req) => {
  const u = await currentUser();
  if (!u || u.role !== "client") return fail("Kyçu si klient për të rezervuar.", 401);
  const b = await req.json();
  await loadCatalog();
  const hours = await getSetting("hours", WEEK);
  const avail = await getSetting("availability", { advanceDays: 21, autoApprove: false });
  const [y, m, d] = String(b.dk).split("-").map(Number);
  const day = new Date(y, m - 1, d), svc = service(b.sid);
  const name = String(b.name || "").trim().slice(0, 100);
  const phone = String(b.phone || "").trim().slice(0, 30);
  const email = String(b.email || u.email || "").trim().slice(0, 100);
  const maxDay = new Date(); maxDay.setDate(maxDay.getDate() + (Number(avail.advanceDays) || 21));
  if (!svc?.active || !svc.docs.includes(b.did) || dayKey(day) !== b.dk || day > maxDay ||
      !doctor(b.did)?.days.includes(day.getDay()) || !slotsFor(day, hours).includes(b.h) || name.length < 3 || !phone)
    return fail("Të dhëna të pavlefshme. Kontrollo shërbimin, mjekun, datën dhe orën.");
  if (email && !/^\S+@\S+\.\S+$/.test(email)) return fail("Email-i nuk është i saktë.");
  const wall = Date.UTC(y, m - 1, d, parseInt(b.h));
  const start = wall - (tz(wall) - wall);
  if (start < Date.now()) return fail("Kjo kohë ka kaluar.");

  let ref = bookingRef();
  for (let i = 0; i < 5; i++) {
    const exists = await db("select no from appts where ref=$1", [ref]);
    if (!exists.length) break;
    ref = bookingRef();
  }

  const oldNo = b.replaceNo ? Number(b.replaceNo) : null;
  if (oldNo) await db("update appts set status='cancelled' where no=$1 and user_id=$2", [oldNo, u.id]);
  let row;
  try {
    [row] = await db(`insert into appts(user_id,sid,did,dk,dl,h,start_ms,name,phone,email,notes,first,ref) values($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13) on conflict do nothing returning ${COLS}`,
      [u.id, b.sid, b.did, b.dk, dayLabel(day), b.h, start, name, phone, email, String(b.notes || "").slice(0, 500), !!b.first, ref]);
  } catch (e) {
    if (oldNo) await db("update appts set status='pending' where no=$1 and user_id=$2", [oldNo, u.id]);
    throw e;
  }
  if (!row) {
    if (oldNo) await db("update appts set status='pending' where no=$1 and user_id=$2", [oldNo, u.id]);
    return fail("Kjo orë u zu. Zgjidh një tjetër.", 409);
  }
  if (avail.autoApprove) await db("update appts set status='approved' where no=$1", [row.no]);
  return Response.json({ item: { ...row, startMs: Number(row.startMs), status: avail.autoApprove ? "approved" : row.status } });
});

export const PATCH = safe(async (req) => {
  const u = await currentUser();
  if (!u) return fail("Duhet të kyçesh.", 401);
  const { no, status } = await req.json();
  const admin = u.role === "admin";
  const allowed = admin ? ["approved", "rejected", "cancelled", "completed"] : ["cancelled"];
  if (!allowed.includes(status)) return fail("Veprim i palejuar.", 403);
  const setCompleted = status === "completed" ? ", completed=true" : status === "approved" ? ", completed=false" : "";
  const rows = await db(`update appts set status=$1${setCompleted} where no=$2 and ${ACTIVE} ${admin ? "" : "and user_id=$3"} returning no`, admin ? [status, Number(no)] : [status, Number(no), u.id]);
  return rows.length ? Response.json({ ok: true }) : fail("Termini nuk u gjet.", 404);
});
