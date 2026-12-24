export const CLINIC = {
  name: "Lumina Dental",
  short: "Lumina Dental",
  tagline: "Buzëqeshja juaj, prioriteti ynë.",
  phone: "+383 44 123 456",
  wa: "38344123456", // ndrysho me numrin real
  address: "Rr. Nënë Tereza, Prishtinë",
  maps: "https://www.google.com/maps/search/?api=1&query=Prishtine+klinika+dentare",
  email: "info@luminadental.example",
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    linkedin: "https://linkedin.com",
  },
};

export const PHOTOS = {
  hero: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1400&q=85",
  clinic: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=80",
  team: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1000&q=80",
  service: {
    s1: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80",
    s2: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80",
    s3: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80",
    s4: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=800&q=80",
    s5: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=800&q=80",
    s6: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=800&q=80",
    s7: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=800&q=80",
    s8: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80",
    s9: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80",
    s10: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80",
    s11: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80",
    s12: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80",
  },
  doctor: {
    d1: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=500&q=80",
    d2: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=500&q=80",
    d3: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=500&q=80",
    d4: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=500&q=80",
  },
};

export const STATS = [
  ["12+", "vjet përvojë klinike"],
  ["5 000+", "pacientë të kënaqur"],
  ["4.9/5", "vlerësim mesatar"],
  ["98%", "pacientë që na rekomandojnë"],
];

// d = dita e javës (0 = e diel), o = hapet, c = mbyllet
export const WEEK = [
  { d: 1, n: "E hënë", o: 9, c: 18 },
  { d: 2, n: "E martë", o: 9, c: 18 },
  { d: 3, n: "E mërkurë", o: 9, c: 18 },
  { d: 4, n: "E enjte", o: 9, c: 18 },
  { d: 5, n: "E premte", o: 9, c: 18 },
  { d: 6, n: "E shtunë", o: 9, c: 14 },
  { d: 0, n: "E diel", o: null, c: null },
];
export const dayHours = (dow) => WEEK.find((w) => w.d === dow);
export const hoursFor = (d) => {
  const w = dayHours(d.getDay());
  if (!w || w.o == null) return [];
  return Array.from({ length: w.c - w.o }, (_, i) => `${String(w.o + i).padStart(2, "0")}:00`);
};

export const DOCTORS = [
  { id: "d1", name: "Dr. Arta Krasniqi", role: "Stomatologe e përgjithshme", years: 12, langs: "Shqip, Anglisht", days: [1, 2, 3, 4, 5], photo: PHOTOS.doctor.d1, bio: "Merret me kontrolle, pastrim dhe mbushje. Njihet për qasjen e qetë me pacientët që kanë frikë nga dentisti." },
  { id: "d2", name: "Dr. Besnik Hoti", role: "Endodont & kirurgji orale", years: 15, langs: "Shqip, Gjermanisht", days: [1, 3, 5, 6], photo: PHOTOS.doctor.d2, bio: "Specialist i trajtimit të kanalit dhe kirurgjisë orale. Qëllimi i tij është që dhëmbi të shpëtohet kudo që është e mundur." },
  { id: "d3", name: "Dr. Drita Gashi", role: "Ortodonte dhe estetikë dentare", years: 9, langs: "Shqip, Anglisht", days: [2, 4, 5, 6], photo: PHOTOS.doctor.d3, bio: "Drejton dhëmbët dhe bën bardhim, faseta e kurora qeramike, me synim një buzëqeshje natyrale." },
  { id: "d4", name: "Dr. Luan Berisha", role: "Implantolog & protetikë", years: 11, langs: "Shqip, Anglisht", days: [1, 2, 4, 5], photo: PHOTOS.doctor.d4, bio: "Specialist i implanteve dentare, urave dhe kurorave, me fokus në funksionalitet afatgjatë dhe estetikë." },
];

export const CATS = ["Diagnostikë & Parandalim", "Trajtime", "Estetikë & Ortodonci", "Kirurgji & Implante"];

// Çmimi dhe kohëzgjatja janë null kur nuk janë konfiguruar nga klinika.
export const SERVICES = [
  { id: "s1", cat: CATS[0], name: "Kontroll stomatologjik", min: 30, price: 0, docs: ["d1", "d2", "d3", "d4"], icon: "stethoscope", photo: PHOTOS.service.s1,
    short: "Ekzaminim i plotë, diagnostikë dhe plan trajtimi i qartë.",
    long: "Mjeku kontrollon dhëmbët, mishrat dhe kafshimin, dhe të shpjegon qartë çfarë duhet dhe sa kushton para se të fillojë çdo trajtim. Kontrolli i parë është falas për pacient të ri.",
    steps: ["Bisedë për gjendjen dhe dhimbjet", "Ekzaminim i dhëmbëve, mishrave dhe kafshimit", "Plan trajtimi me çmim transparent"],
    tip: "Sill me vete listën e ilaçeve që merr rregullisht." },
  { id: "s2", cat: CATS[0], name: "Pastrim profesional i dhëmbëve", min: 40, price: 25, docs: ["d1", "d3"], icon: "sparkle", photo: PHOTOS.service.s2,
    short: "Heqja e tartarit me ultratinguj, lustrim dhe këshilla kujdesi.",
    long: "Tartari grumbullohet edhe kur pastron dhëmbët mirë dhe mund të shkaktojë gjakderdhje të mishrave. Pastrimi profesional e heq atë dhe i lë dhëmbët të lëmuar e të shëndetshëm.",
    steps: ["Heqja e tartarit me ultratinguj", "Pastrimi i njollave nga kafeja dhe çaji", "Lustrim dhe udhëzime për kujdes në shtëpi"],
    tip: "Rekomandohet çdo gjashtë muaj." },
  { id: "s3", cat: CATS[1], name: "Mbushje të dhëmbëve", min: 45, price: 30, docs: ["d1", "d2"], icon: "tooth", photo: PHOTOS.service.s3,
    short: "Mbushje estetike me material kompozit në ngjyrën e dhëmbit.",
    long: "Kariesi hiqet plotësisht dhe dhëmbi rindërtohet me material që përputhet me ngjyrën natyrale të dhëmbit, duke ruajtur formën dhe funksionin e tij.",
    steps: ["Anestezi lokale", "Heqja e kariesit dhe pastrimi", "Mbushja dhe rregullimi i kafshimit"],
    tip: "Mos ha ushqime të forta për një orë pas mbushjes." },
  { id: "s4", cat: CATS[1], name: "Trajtim i kanalit të rrënjës", min: 90, price: 80, docs: ["d2"], icon: "shield", photo: PHOTOS.service.s4,
    short: "Shpëton dhëmbin kur nervi është i infektuar.",
    long: "Kur infeksioni arrin te nervi, trajtimi i kanalit e pastron dhe e mbyll kanalin, duke të lejuar ta mbash dhëmbin në vend që ta nxjerrësh.",
    steps: ["Anestezi dhe hapja e dhëmbit", "Pastrimi dhe mbyllja e kanaleve", "Mbushje e përkohshme ose e përhershme"],
    tip: "Pas trajtimit mund të ndjesh pak ndjeshmëri për disa ditë." },
  { id: "s5", cat: CATS[2], name: "Zbardhim i dhëmbëve", min: 60, price: 120, docs: ["d1", "d3"], icon: "sparkle", photo: PHOTOS.service.s5,
    short: "Bardhim profesional i sigurt nën kontrollin e mjekut.",
    long: "Bardhim modern që ndriçon dhëmbët disa nuanca në një seancë, pa dëmtuar smaltin, me mbrojtje të mishrave dhe fluorizim përfundimtar.",
    steps: ["Pastrimi dhe mbrojtja e mishrave", "Aplikimi i xhelit zbardhues dhe aktivizimi", "Fluorizim për uljen e ndjeshmërisë"],
    tip: "Për dy ditë shmang kafenë, çajin dhe verën e kuqe." },
  { id: "s6", cat: CATS[2], name: "Kurora dentare", min: 60, price: 150, docs: ["d1", "d3", "d4"], icon: "crown", photo: PHOTOS.service.s6,
    short: "Kurorë qeramike që duket dhe ndihet si dhëmb natyral.",
    long: "Kurora mbulon dhe forcon një dhëmb të dobësuar ose pas trajtimit të kanalit, me ngjyrë dhe formë që përputhet në mënyrë të përkryer me buzëqeshjen tënde.",
    steps: ["Përgatitja e dhëmbit dhe matja digjitale", "Kurora e përkohshme", "Vendosja e kurorës përfundimtare"],
    tip: "Seanca e dytë bëhet pas disa ditësh, kur kurora është gati." },
  { id: "s7", cat: CATS[1], name: "Ura dentare", min: null, price: null, docs: ["d4"], icon: "bridge", photo: PHOTOS.service.s7,
    short: "Zëvendësim i dhëmbëve të munguar me urë fikse.",
    long: "Ura dentare lidhet me dhëmbët fqinjë ose implante dhe rikthen aftësinë për të kafshuar e për të folur qartë. Çmimi dhe kohëzgjatja përcaktohen pas vlerësimit individual.",
    steps: ["Vlerësimi i dhëmbëve mbështetës", "Përgatitja dhe matja", "Vendosja dhe rregullimi i urës"],
    tip: "Kërkohet kontroll paraprak për të përcaktuar opsionin më të përshtatshëm." },
  { id: "s8", cat: CATS[3], name: "Implante dentare", min: null, price: null, docs: ["d4", "d2"], icon: "implant", photo: PHOTOS.service.s8,
    short: "Zgjidhja më e qëndrueshme për dhëmbët e munguar.",
    long: "Implanti titani vendoset në kockë dhe shërben si rrënjë artificiale për një kurorë të re. Kërkon vlerësim me rentgen dhe plan individual; çmimi konfirmohet nga klinika.",
    steps: ["Konsultë dhe analizë e kockës", "Vendosja e implantit", "Integrimi dhe vendosja e kurorës"],
    tip: "Kërkohet shqyrtim individual para rezervimit." },
  { id: "s9", cat: CATS[2], name: "Ortodonci", min: 30, price: 0, docs: ["d3"], icon: "braces", photo: PHOTOS.service.s9,
    short: "Vlerësim dhe plan për drejtimin e dhëmbëve.",
    long: "Ortodontja vlerëson kafshimin dhe të tregon opsionet (aparat fiks ose i lëvizshëm), kohëzgjatjen dhe çmimin. Konsulta fillestare është falas.",
    steps: ["Ekzaminim, fotografi dhe matje", "Diskutim i opsioneve të trajtimit", "Plan dhe çmim i qartë"],
    tip: "Përshtatet për të rritur dhe për fëmijë mbi 8 vjeç." },
  { id: "s10", cat: CATS[2], name: "Faseta estetike", min: null, price: null, docs: ["d3"], icon: "veneer", photo: PHOTOS.service.s10,
    short: "Rregullim i ngjyrës, formës dhe simetrisë së dhëmbëve.",
    long: "Fasetat e holla qeramike ngjiten në sipërfaqen e përparme të dhëmbëve për një buzëqeshje të lëmuar dhe natyrale. Çmimi përcaktohet sipas numrit të dhëmbëve.",
    steps: ["Analizë e buzëqeshjes dhe plan estetik", "Përgatitje minimale dhe matje", "Ngjitja e fasetave qeramike"],
    tip: "Kërkohet konsultë estetike për plan individual." },
  { id: "s11", cat: CATS[3], name: "Kirurgji orale", min: null, price: null, docs: ["d2", "d4"], icon: "surgery", photo: PHOTOS.service.s11,
    short: "Ndërhyrje kirurgjikale të planifikuara me kujdes.",
    long: "Përfshin nxjerrje komplekse, heqje të dhëmbëve të përfshirë dhe procedura të tjera kirurgjikale, me anestezi lokale dhe udhëzime të plota për shërim.",
    steps: ["Vlerësim klinik dhe rentgen", "Procedura kirurgjikale", "Kontroll pas shërimit"],
    tip: "Çmimi dhe kohëzgjatja konfirmohen pas vlerësimit." },
  { id: "s12", cat: CATS[3], name: "Ekstraksion i dhëmbëve", min: 30, price: 25, docs: ["d1", "d2"], icon: "tooth", photo: PHOTOS.service.s12,
    short: "Nxjerrje e dhëmbit me anestezi lokale, pa dhimbje.",
    long: "Kur dhëmbi nuk mund të shpëtohet, nxirret me teknikë të butë. Të japim udhëzime të qarta për shërimin dhe mundësitë e zëvendësimit.",
    steps: ["Anestezi lokale", "Nxjerrja e dhëmbit", "Udhëzime për shërimin"],
    tip: "Mos pi me kamish dhe mos pështyj fort për 24 orë." },
];

export const FAQ = [
  ["Sa kushton kontrolli i parë?", "Kontrolli stomatologjik për pacient të ri është falas."],
  ["A dhemb trajtimi?", "Punojmë me anestezi lokale, kështu që trajtimet bëhen pa dhimbje."],
  ["Sa shpesh duhet të vij?", "Çdo gjashtë muaj për kontroll dhe pastrim profesional."],
  ["Si e ndryshoj ose e anuloj terminin?", "Te 'Terminet' shtyp 'Ndrysho' ose 'Anulo', ose na shkruaj në WhatsApp."],
  ["A pranoni pacientë me urgjencë?", "Po. Përdor 'Triazh' ose thirr numrin tonë dhe të gjejmë orë të lirë."],
  ["A mund ta instaloj aplikacionin në telefon?", "Po. Lumina Dental është PWA: shtoje në ekranin kryesor nga menuja e shfletuesit."],
];

export const REVIEWS = [
  ["Arbnora K.", "Kisha frikë nga dentisti, por Dr. Arta më qetësoi dhe nuk ndjeva asgjë. Ambienti është shumë i qetë dhe modern."],
  ["Liridon M.", "Rezervova online në pak minuta dhe më pritën fiks në orë. Nuk prita fare në recepcion."],
  ["Fjolla S.", "Zbardhimi doli shumë natyral, pa ndjeshmëri. E rekomandoj me gjithë zemër."],
  ["Driton B.", "Trajtimi i kanalit te Dr. Besnik ishte pa dhimbje dhe më shpëtoi dhëmbin. Shumë profesional."],
];

export const ADVANTAGES = [
  ["Teknologji moderne", "Pajisje digjitale dhe materiale të klasës së parë për trajtime të sigurta."],
  ["Pa pritje", "Rezervim online me orare të lira në kohë reale dhe respektim i orarit."],
  ["Çmime transparente", "E dimi çmimin para se të fillojë trajtimi. Pagesa bëhet në klinikë."],
  ["Qasje humane", "Ekip i përvojësuar që shpjegon çdo hap dhe kujdeset për rehatinë tënde."],
];

const DAYN = ["e diel", "e hënë", "e martë", "e mërkurë", "e enjte", "e premte", "e shtunë"];
export const allDays = (n = 21) => Array.from({ length: n }, (_, i) => { const d = new Date(); d.setDate(d.getDate() + i); return d; }).filter((d) => d.getDay() !== 0);
export const dayKey = (d) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
export const dayLabel = (d) => `${DAYN[d.getDay()]} ${d.getDate()}.${d.getMonth() + 1}`;
export const euro = (x) => (x == null || x === "" ? "Sipas konsultës" : Number(x) === 0 ? "Falas" : `${Number(x).toFixed(0)} €`);
export const duration = (m) => (m == null || m === "" ? "Sipas rastit" : `${m} min`);
export const service = (id) => ALL.service.find((s) => s.id === id);
export const doctor = (id) => ALL.doctor.find((d) => d.id === id);
export const initials = (name) => name.replace("Dr. ", "").split(" ").map((w) => w[0]).join("");

export function freeDoctor(sid, did, d, h, mine) {
  const dk = dayKey(d);
  const svc = service(sid);
  if (!svc) return null;
  const pool = did && did !== "any" ? [did] : svc.docs;
  return pool.find((id) =>
    svc.docs.includes(id) &&
    doctor(id)?.days.includes(d.getDay()) &&
    !mine.some((a) => a.did === id && a.dk === dk && a.h === h)
  ) || null;
}

export const ALL = { doctor: [...DOCTORS], service: [...SERVICES] };
export function applyCatalog(rows) {
  if (!rows) return;
  for (const [kind, list] of [["doctor", DOCTORS], ["service", SERVICES]]) {
    ALL[kind] = rows.filter((r) => r.kind === kind).map((r) => ({ ...r.data, id: r.id, active: r.active }));
    list.splice(0, list.length, ...ALL[kind].filter((x) => x.active));
  }
  for (const s of ALL.service) s.docs = (s.docs || []).filter((id) => DOCTORS.some((d) => d.id === id));
}
