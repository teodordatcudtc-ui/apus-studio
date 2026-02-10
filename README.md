# Apus Studio – site Next.js

Site multi‑page pentru salonul **Apus Studio** (coafor, frizerie, manichiură) din Strada Apusului 75, București. Proiectul folosește **Next.js (App Router) + TypeScript + Tailwind CSS + Framer Motion**, cu un design asimetric, premium, inspirat din atmosfera reală a salonului.

## Stack & structură

- **Framework**: Next.js 14 (App Router, `app/`)
- **Limbaj**: TypeScript
- **Stilizare**: Tailwind CSS + utilitare custom (`globals.css`)
- **Animații**: Framer Motion (în special în hero)
- **Routing**:
  - `/` – Home (hero puternic, overview servicii)
  - `/despre-noi` – Storytelling & viziune
  - `/servicii` – Index servicii
  - `/servicii/frizerie` – Detalii frizerie & barbă
  - `/servicii/coafor` – Detalii coafor & colorări
  - `/servicii/manichiura` – Detalii manichiură & unghii tehnice
  - `/galerie` – Layout mozaic, non‑clasic
  - `/contact` – Formular validat + hartă Google Maps
  - `/legal` – Privacy & Terms
  - SEO tehnic: `/sitemap.xml`, `/robots.txt`

## Instalare & rulare (comenzi de folosit)

În folderul proiectului `apus-studio` rulează, în ordine:

```bash
npm install
npm run dev
```

Pentru build de producție:

```bash
npm run build
npm start
```

Pentru lint:

```bash
npm run lint
```

> **Notă:** Asigură‑te că ai Node.js instalat (ideal versiunea LTS actuală).

## Personalizare conținut

- Actualizează textele (descrieri, intervale, beneficii) direct în fișierele din `app/`.
- Completează **prețurile reale** în paginile:
  - `app/servicii/frizerie/page.tsx`
  - `app/servicii/coafor/page.tsx`
  - `app/servicii/manichiura/page.tsx`
- Înlocuiește descrierile de echipă din `app/despre-noi/page.tsx` cu numele și fotografiile reale.

### Galerie – înlocuire cu poze reale

1. Creează folderul `public/galerie`.
2. Copiază acolo fotografiile dorite (de exemplu `salon-exterior.jpg`, `frizerie-1.jpg`, `coafor-1.jpg`, `manichiura-1.jpg`).
3. În `app/galerie/page.tsx`, înlocuiește blocurile colorate cu componente `Image` sau `img` care referă imaginile respective, menținând grila actuală (pentru a păstra layout-ul asimetric).

### Branding & culori

Paleta este definită în `tailwind.config.ts`:

- Background principal: `apus-bg` – #050407
- Accent principal: `apus-gold` – #f5c15c
- Accent secundar: `apus-rose` – #ff8f9c
- Text / neutral: `apus-ink` – #f7f5f0
- Highlight subtil & linii: `apus-outline`, `apus-muted`

Fonturile sunt gândite ca:

- Titluri: `font-display` (ex: *Playfair Display* sau un serif elegant)
- Body: `font-sans` (ex: *Satoshi* / system‑ui)

Poți încărca fonturile reale prin `next/font` sau prin `<link>` în `app/layout.tsx` și să le mapezi la aceste familii Tailwind.

## SEO & accesibilitate

- Metadata globală configurată în `app/layout.tsx` (titlu, descriere, OpenGraph).
- Per‑page `metadata` în paginile importante (`despre-noi`, `servicii`, `contact`, `galerie`, `legal`).
- `app/sitemap.ts` generează automat `sitemap.xml`.
- `app/robots.ts` definește reguli de indexare și linkul către sitemap.
- Schema.org **LocalBusiness / HairSalon** este inclusă ca JSON‑LD în `app/layout.tsx`.
- Formularele folosesc:
  - `<label>` legat prin `htmlFor`
  - `aria-invalid`, `aria-describedby` și mesaje de eroare cu `role="alert"`
  - `aria-live` pentru statusul trimiterii.

## Formular de contact

- Componentă client: `app/contact/ContactForm.tsx`
- Validări:
  - nume: obligatoriu
  - telefon: format simplu numeric
  - serviciu: select obligatoriu
  - mesaj: obligatoriu
- Trimite un `POST` către `/api/contact` (`app/api/contact/route.ts`), unde poți integra:
  - trimitere email (ex: nodemailer, un provider extern)
  - salvare într-un CRM
  - trimitere către un bot de WhatsApp etc.

Actualmente ruta API doar loghează payload‑ul în server (poți modifica ușor).

## Checklist de verificare după generare

1. **Instalare & rulare**
   - [ ] Rulezi `npm install` fără erori.
   - [ ] Rulezi `npm run dev` și accesezi `http://localhost:3000`.

2. **Navigație & responsive**
   - [ ] Meniul de sus funcționează pe desktop (click pe toate paginile).
   - [ ] Meniul hamburger se deschide/închide corect pe telefon, fără blocaje și fără probleme de zoom.
   - [ ] Toate link‑urile rămân în același tab (fără anchor‑scroll între secțiuni).

3. **Conținut**
   - [ ] Completezi prețurile reale la toate serviciile.
   - [ ] Actualizezi numele și descrierile echipei în `Despre noi`.
   - [ ] Încarci fotografiile reale în `public/galerie` și le legi în `app/galerie/page.tsx`.

4. **Formular contact**
   - [ ] Testezi trimiterea cu câmpuri goale (să apară mesajele de eroare).
   - [ ] Testezi cu date valide (status „trimis cu succes”).
   - [ ] Verifici că vezi payload‑ul în consolă server (dacă pornești serverul în mod dev).
   - [ ] Dacă vrei email/WhatsApp, integrezi logica în `app/api/contact/route.ts`.

5. **SEO & indexare**
   - [ ] Verifici `https://www.apusstudio.ro/sitemap.xml` după deploy (sau `localhost:3000/sitemap.xml` în dev).
   - [ ] Verifici `robots.txt`.
   - [ ] Ajustezi titlurile și descrierile per pagină, dacă schimbi poziționarea de brand.

6. **Detalii de design**
   - [ ] Înlocuiești fonturile cu cele reale folosite pe siglă / branding.
   - [ ] Ajustezi intensitatea gradientelor și a umbrei în hero pentru a se potrivi cu fotografiile reale.
   - [ ] Verifici contrastul textelor pe mobil (să fie ușor de citit).

După parcurgerea acestui checklist, site‑ul ar trebui să fie pregătit pentru lansare publică. 

