import { currentUser, fail, getSetting, safe, setSetting } from "../../../lib/server";
import { WEEK } from "../../../lib/data";

export const GET = safe(async () => {
  const u = await currentUser();
  if (u?.role !== "admin") return fail("Vetëm për administratorin.", 403);
  return Response.json({
    hours: await getSetting("hours", WEEK),
    availability: await getSetting("availability", { slotMinutes: 60, advanceDays: 21, maxPerSlot: 1, autoApprove: false }),
  });
});

export const POST = safe(async (req) => {
  const u = await currentUser();
  if (u?.role !== "admin") return fail("Vetëm për administratorin.", 403);
  const b = await req.json();
  if (Array.isArray(b.hours)) {
    const hours = WEEK.map((w) => {
      const x = b.hours.find((h) => h.d === w.d) || w;
      const o = x.o === null || x.o === "" ? null : Math.min(23, Math.max(0, Number(x.o)));
      const c = x.c === null || x.c === "" ? null : Math.min(24, Math.max(0, Number(x.c)));
      return { d: w.d, n: w.n, o, c: o != null && c != null && c > o ? c : null };
    });
    await setSetting("hours", hours);
  }
  if (b.availability && typeof b.availability === "object") {
    const a = b.availability;
    await setSetting("availability", {
      slotMinutes: 60,
      advanceDays: Math.min(60, Math.max(7, Number(a.advanceDays) || 21)),
      maxPerSlot: Math.min(5, Math.max(1, Number(a.maxPerSlot) || 1)),
      autoApprove: !!a.autoApprove,
    });
  }
  return Response.json({ ok: true });
});
