import { currentUser, db, fail, safe } from "../../../lib/server";
import { loadCatalog } from "../../../lib/catalog";
import { CATS, DOCTORS, PHOTOS } from "../../../lib/data";

export const POST = safe(async (req) => {
  if ((await currentUser())?.role !== "admin") return fail("Vetëm për administratorin.", 403);
  await loadCatalog();
  const { kind, id, data = {}, active } = await req.json();
  if (active === false || active === true) {
    if (!["doctor", "service"].includes(kind) || !id) return fail("Të dhëna të pavlefshme.");
    await db("update catalog set active=$1 where id=$2 and kind=$3", [active === true, String(id), kind]);
    return Response.json({ ok: true });
  }
  const t = (k, n = 100) => String(data[k] || "").trim().slice(0, n);
  const numOrNull = (v) => (v === "" || v == null ? null : Number(v));
  const arr = (k) => (Array.isArray(data[k]) ? data[k] : []);
  let x;
  if (kind === "doctor") {
    x = {
      name: t("name"), role: t("role"), bio: t("bio", 600), langs: t("langs"),
      years: Math.max(0, Number(data.years) || 0), days: arr("days").map(Number),
      photo: t("photo", 500) || PHOTOS.doctor[id] || "",
    };
    if (x.name.length < 3 || !x.days.length) return fail("Shkruaj emrin dhe zgjidh ditët e punës.");
  } else if (kind === "service") {
    const price = numOrNull(data.price), min = numOrNull(data.min);
    x = {
      name: t("name"), cat: CATS.includes(data.cat) ? data.cat : CATS[0],
      price: price == null || Number.isNaN(price) ? null : Math.max(0, price),
      min: min == null || Number.isNaN(min) ? null : Math.max(5, min),
      short: t("short", 200), long: t("long", 1000), tip: t("tip", 200),
      steps: arr("steps"), docs: arr("docs"),
      photo: t("photo", 500) || PHOTOS.service[id] || "",
      icon: t("icon", 40) || "tooth",
    };
    if (x.name.length < 3 || !x.docs.length) return fail("Plotëso emrin dhe zgjidh së paku një mjek.");
  } else return fail("Lloj i panjohur.");
  const newId = id || `${kind === "doctor" ? "d" : "s"}${Date.now()}`;
  await db(`insert into catalog(id,kind,data,active) values($1,$2,$3,true)
    on conflict(id) do update set data=excluded.data, kind=excluded.kind, active=true`,
    [newId, kind, JSON.stringify(x)]);
  return Response.json({ ok: true, id: newId });
});
