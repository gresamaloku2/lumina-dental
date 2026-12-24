import { adminConfigured, currentUser, db, fail, hash, safe, setSession, verify } from "../../../lib/server";
import { demoAccounts } from "../../../lib/accounts";

export const GET = safe(async () => Response.json({ user: await currentUser(), adminConfigured: adminConfigured() }));

export const POST = safe(async (req) => {
  const b = await req.json();
  const s = (k, n = 100) => String(b[k] || "").trim().slice(0, n);
  const email = s("email").toLowerCase(), pw = String(b.password || "").trim();
  if (b.action === "logout") { await setSession(null); return Response.json({ ok: true }); }
  if (b.action === "demo") {
    const acc = demoAccounts()[b.admin ? "admin" : "client"];
    const email = acc.email, pw = acc.password;
    if (!email || !pw) return fail("Llogaria demo nuk është konfiguruar në .env.local.", 400);
    const [demo] = await db("select id,role,pass from users where email=$1", [email]);
    if (!demo || !verify(pw, demo.pass)) return fail("Llogaria demo nuk është gati. Rinis serverin.", 400);
    await setSession(demo.id);
    return Response.json({ role: demo.role });
  }
  const u = await currentUser();
  if (b.action === "profile") {
    if (!u) return fail("Duhet të kyçesh.", 401);
    if (s("name").length < 3) return fail("Shkruaj emrin e plotë.");
    const phone = s("phone", 30);
    if (phone && !/^(\+383|0)?4\d{7}$/.test(phone.replace(/[\s-]/g, ""))) return fail("Numri i telefonit duhet të jetë i Kosovës, p.sh. 044123456.");
    await db("update users set name=$1, phone=$2, avatar=$3 where id=$4", [s("name"), phone, s("avatar", 500), u.id]);
    return Response.json({ ok: true });
  }
  if (b.action === "preferences") {
    if (!u) return fail("Duhet të kyçesh.", 401);
    await db("update users set notify_email=$1, notify_wa=$2, privacy=$3 where id=$4", [!!b.notify_email, !!b.notify_wa, !!b.privacy, u.id]);
    return Response.json({ ok: true });
  }
  let user;
  if (b.action === "register") {
    if (s("name").length < 3 || !/^\S+@\S+\.\S+$/.test(email) || pw.length < 8) return fail("Plotëso emrin, email-in dhe fjalëkalimin (së paku 8 shenja).");
    const phone = s("phone", 30);
    [user] = await db("insert into users(name,email,phone,pass) values($1,$2,$3,$4) on conflict(email) do nothing returning id,role", [s("name"), email, phone, hash(pw)]);
    if (!user) return fail("Ky email është i regjistruar. Provo të hysh.");
  } else {
    [user] = await db("select id,role,pass from users where email=$1", [email]);
    if (!user || !verify(pw, user.pass)) {
      console.log("[auth] login i dështuar:", email, "user_found:", !!user, "pw_len:", pw.length, "admin:", !!b.admin);
      return fail("Email ose fjalëkalim i gabuar.", 401);
    }
  }
  await setSession(user.id);
  return Response.json({ role: user.role });
});
