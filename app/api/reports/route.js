import { currentUser, db, fail, safe } from "../../../lib/server";
import { loadCatalog } from "../../../lib/catalog";
import { doctor, service } from "../../../lib/data";

export const GET = safe(async () => {
  const u = await currentUser();
  if (u?.role !== "admin") return fail("Vetëm për administratorin.", 403);
  await loadCatalog();
  const appts = (await db(`select no,sid,did,dl,dk,start_ms as "startMs",status,completed,name,email,phone,ref from appts order by start_ms`)).map((r) => ({ ...r, startMs: Number(r.startMs) }));
  const patients = await db("select id,name,email,phone from users where role='client' order by name");
  const now = new Date();
  const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const endOfDay = startOfDay + 86400000;
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
  const priceOf = (a) => Number(service(a.sid)?.price || 0);
  const active = appts.filter((a) => ["pending", "approved", "completed"].includes(a.status));

  const monthly = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1);
    const key = `${d.getFullYear()}-${d.getMonth()}`;
    const list = appts.filter((a) => { const x = new Date(a.startMs); return `${x.getFullYear()}-${x.getMonth()}` === key; });
    const label = d.toLocaleDateString("sq-AL", { month: "short" });
    return {
      label, key,
      appointments: list.length,
      revenue: list.filter((a) => a.status === "approved" || a.status === "completed").reduce((s, a) => s + priceOf(a), 0),
    };
  });

  const byStatus = ["pending", "approved", "completed", "rejected", "cancelled"].map((status) => ({
    status, count: appts.filter((a) => a.status === status).length,
  }));

  const byService = Object.values(appts.reduce((acc, a) => {
    const name = service(a.sid)?.name || "Shërbim";
    acc[name] ||= { name, count: 0, revenue: 0 };
    acc[name].count++;
    if (a.status === "approved" || a.status === "completed") acc[name].revenue += priceOf(a);
    return acc;
  }, {})).sort((a, b) => b.count - a.count).slice(0, 6);

  const byDoctor = Object.values(appts.reduce((acc, a) => {
    const name = doctor(a.did)?.name || "Mjek";
    acc[name] ||= { name, count: 0 };
    acc[name].count++;
    return acc;
  }, {})).sort((a, b) => b.count - a.count);

  return Response.json({
    summary: {
      patients: patients.length,
      today: appts.filter((a) => a.startMs >= startOfDay && a.startMs < endOfDay && a.status !== "cancelled").length,
      upcoming: appts.filter((a) => a.startMs >= now && ["pending", "approved"].includes(a.status)).length,
      monthly: appts.filter((a) => a.startMs >= startOfMonth && a.status !== "cancelled").length,
      revenue: active.filter((a) => a.status === "approved" || a.status === "completed").reduce((s, a) => s + priceOf(a), 0),
      approvalRate: appts.length ? Math.round((appts.filter((a) => a.status === "approved" || a.status === "completed").length / appts.length) * 100) : 0,
    },
    monthly, byStatus, byService, byDoctor,
    appts, patients,
  });
});
