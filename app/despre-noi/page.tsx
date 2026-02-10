import Link from "next/link";

export const metadata = {
  title: "Despre noi",
  description:
    "Află povestea Apus Studio – salon de coafor, frizerie și manichiură din Militari, București."
};

export default function AboutPage() {
  return (
    <div className="section-shell pt-16">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-start">
        <div className="space-y-8">
          <div className="space-y-3">
            <span className="tag-pill">Despre Apus Studio</span>
            <h1 className="font-display text-3xl text-apus-ink sm:text-4xl">
              Un salon mic, cu energie de studio foto la ora de aur.
            </h1>
          </div>
          <p className="max-w-2xl text-sm leading-relaxed text-apus-muted sm:text-base">
            Fațada din lemn, geamurile mari și verdeața din jur nu sunt un
            decor inventat. Așa arată spațiul real al salonului de pe Strada
            Apusului 75. Am păstrat vibe-ul de casă primitoare și l-am dus în
            interior: lumină caldă, detalii din lemn, plante, oglinzi mari,
            muzică discretă.
          </p>
          <p className="max-w-2xl text-sm leading-relaxed text-apus-muted sm:text-base">
            Misiunea noastră este să îmbinăm{" "}
            <span className="text-apus-ink">
              precizia tehnică a unui studio profesionist
            </span>{" "}
            cu atmosfera relaxată a unui salon de cartier. Fără atitudini
            reci, fără lucrat pe fugă. Doar oameni atenți, care își cunosc
            meseria și își respectă clienții.
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="floating-badge">
              <p className="text-xs uppercase tracking-[0.2em] text-apus-muted">
                Viziune
              </p>
              <p className="mt-1 text-sm text-apus-ink">
                Un salon unde revii nu doar pentru rezultat, ci pentru cum te-ai
                simțit pe scaun.
              </p>
            </div>
            <div className="floating-badge">
              <p className="text-xs uppercase tracking-[0.2em] text-apus-muted">
                Stil
              </p>
              <p className="mt-1 text-sm text-apus-ink">
                Look-uri curate, actuale, adaptate feței și stilului tău de
                viață.
              </p>
            </div>
            <div className="floating-badge">
              <p className="text-xs uppercase tracking-[0.2em] text-apus-muted">
                Promisiune
              </p>
              <p className="mt-1 text-sm text-apus-ink">
                Explicăm înainte ce facem. Nu experimentăm pe tine.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card-split p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-apus-muted">
              Echipa Apus Studio
            </p>
            <p className="mt-3 text-sm text-apus-ink">
              Imaginează-ți o echipă compactă, în care fiecare are specializarea
              lui: frizer, hairstylist, tehnician de unghii. Fiecare își
              păstrează zona de expertiză, dar lucrează împreună pentru același
              lucru: ca tu să ieși pe ușă mulțumit.
            </p>
            <p className="mt-3 text-sm text-apus-muted">
              Fiecare membru al echipei are propriul stil, dar toți împărtășesc
              aceeași atenție pentru detalii și aceeași grijă pentru oamenii
              care le trec pragul.
            </p>
          </div>

          <div className="floating-badge space-y-3">
            <p className="text-xs uppercase tracking-[0.2em] text-apus-muted">
              Ce ne diferențiază
            </p>
            <ul className="space-y-1.5 text-sm text-apus-ink">
              <li>Salon fizic vizibil, nu ascuns într-un bloc de birouri.</li>
              <li>Combinăm frizeria, coaforul și manichiura în același loc.</li>
              <li>
                Comunicăm deschis – îți spunem ce se potrivește și ce nu.
              </li>
            </ul>
            <Link href="/galerie" className="btn-ghost mt-2 w-full">
              Intră în atmosferă · Galerie foto
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

