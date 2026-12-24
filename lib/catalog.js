import { db, getSetting, setSetting } from "./server";
import { ALL, applyCatalog } from "./data";

let seeded;
export async function loadCatalog() {
  seeded ||= (async () => {
    const version = await getSetting("catalog_version", 0);
    if (version < 2) {
      // Version 2: 12 shërbime dhe 4 mjekë të plotë. Ruaj çdo ndryshim që admini ka bërë më pas.
      await db("delete from catalog");
      for (const kind of ["doctor", "service"])
        for (const x of ALL[kind])
          await db("insert into catalog(id,kind,data,active) values($1,$2,$3,true) on conflict(id) do update set data=excluded.data, kind=excluded.kind", [x.id, kind, JSON.stringify(x)]);
      await setSetting("catalog_version", 2);
    }
    const rows = await db("select id,kind,data,active from catalog order by length(id), id");
    applyCatalog(rows);
    return rows;
  })().catch((e) => { seeded = null; throw e; });
  await seeded;
  const rows = await db("select id,kind,data,active from catalog order by length(id), id");
  applyCatalog(rows);
  return rows;
}
