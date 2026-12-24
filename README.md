# Lumina Dental — DENTAL CLINIC PRO (PWA)

Aplikacion profesional PWA për klinikë dentare, në gjuhën shqipe, me Next.js 15 (App Router), React 19 dhe PostgreSQL/PGlite.

## Faqet kryesore
- **Ballina** (`/`): titulli “Buzëqeshja juaj, prioriteti ynë.”, CTA për rezervim dhe shërbime, shërbime të zgjedhura, pse ne, specialistët, vlerësime, orari, lokacioni, FAQ, footer me rrjete sociale.
- **Shërbimet** (`/sherbimet`): 12 shërbime me foto, përshkrim, çmim/kohëzgjatje kur janë konfiguruar, kërkim, filtra dhe faqe detajesh (`/sherbimet/[id]`).
- **Rezervo** (`/rezervo`): 6 hapa (shërbimi → mjeku → data në kalendar → ora → të dhënat e pacientit → rishikim/konfirmim), kod unik rezervimi `LD-XXXXXX`, parandalim i mbivendosjes, konfirmim WhatsApp dhe `.ics` për kalendar.
- **Terminet** (`/terminet`): skeda Të ardhshme / Të përfunduara / Të anuluara, detaje, ndryshim dhe anulim.
- **Profili** (`/profil`): foto, të dhëna personale, historiku i termineve, njoftime, privatësi dhe dilje nga llogaria.
- **Navigimi** mobil: shirit i poshtëm fiks me 5 artikuj: `BALLINA`, `SHËRBIMET`, `REZERVO`, `TERMINET`, `PROFILI` (me mbështetje safe-area); në desktop shndërrohet në dock lundrues plus menyja e sipërme.
- **Shtesë**: Mjekët, Triazh urgjence, Kontakt & orari, Hyrje klienti (`/hyr`), Hyrje administratori (`/admin/hyr`), Paneli admin (`/admin`).

## Paneli i administratorit (`/admin`)
- Statistika: pacientë gjithsej, termine sot / të ardhshme / këtë muaj, të ardhura të vlerësuara, shkalla e aprovimit.
- Raporte me grafikë: aktiviteti 6-mujor (termine/të ardhura), statusi, shërbimet më të kërkuara, ngarkesa sipas mjekut.
- Tabela: menaxhimi i termineve (aprovo, refuzo, përfundo, anulo, kërkim/filtër), klientëve, mjekëve dhe shërbimeve/çmimeve.
- Orari i punës dhe rregullat e disponueshmërisë (ditët e rezervimit, aprovim automatik) ruhen në databazë dhe ndikojnë drejtpërdrejt në kalendarin e rezervimit.

## Nisja
```bash
npm install
npm run dev        # http://localhost:3000
```
Për prodhim: `npm run build && npm start` (mos ekzekuto `build` ndërsa `dev` është aktiv).

## Konfigurimi (i detyrueshëm për admin)
Kopjo `.env.example` në `.env.local` dhe plotëso:
```
DATABASE_URL=              # opsional lokalisht; për Vercel/Neon i detyrueshëm
SESSION_SECRET=varg-i-gjatë-sekret
ADMIN_EMAIL=email-i-adminit
ADMIN_PASSWORD=fjalëkalimi-i-fortë
```
- **Nuk ka kredenciale admin parazgjedhur.** Pa `ADMIN_EMAIL` dhe `ADMIN_PASSWORD`, hyrja admin shfaq udhëzim konfigurimi dhe refuzon hyrjen.
- Pa `DATABASE_URL`, lokalisht përdoret PGlite në `./.data/`.
- Klienti regjistrohet lirisht në `/hyr`.

## PWA
- `app/manifest.js` → `/manifest.webmanifest`, ikona `public/icon-192.png`, `public/icon-512.png`, `public/apple-touch-icon.png`, ngjyra `#0b2545`.
- `public/sw.js`: cache-first për asetet, network-first për faqet, asnjë cache për `/api/`, faqe offline `/offline.html`.
- `components/InstallPWA.js`: buton instalimi kur shfletuesi e lejon.
- iPhone: Safari → Share → Add to Home Screen. Android: Chrome → ⋮ → Install app.

## Për klinikën
- `lib/data.js`: emri, telefoni, WhatsApp, adresa, orari parazgjedhur, 12 shërbimet, mjekët, vlerësimet, statistikat.
- Ndryshimet e orarit, çmimeve dhe katalogut bëhen nga paneli admin dhe ruhen në databazë.
