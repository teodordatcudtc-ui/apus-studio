import { Hero } from "../components/Hero";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="section-shell pt-4">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_minmax(0,1fr)]">
          <div className="space-y-8">
            <div className="tag-pill">Trăim în ritmul cartierului</div>
            <h2 className="font-display text-2xl text-apus-ink sm:text-3xl">
              Un salon care arată ca un mic chalet urban –{" "}
              <span className="text-gradient-gold">
                dar lucrează ca un studio
              </span>
              .
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-apus-muted sm:text-base">
              Apus Studio s-a născut din nevoia unui loc cald, fără grabă, unde
              frizeria, coaforul și manichiura nu sunt servicii separate, ci
              părți din aceeași experiență. Lemn, verdeață, lumină filtrată –
              totul e gândit să te scoată pentru o oră din ritmul aglomerat al
              Bucureștiului.
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="floating-badge">
                <p className="text-xs uppercase tracking-[0.2em] text-apus-muted">
                  Frizerie
                </p>
                <p className="mt-1 text-sm text-apus-ink">
                  Tunsori curate, fade-uri precise, styling de barbă.
                </p>
              </div>
              <div className="floating-badge">
                <p className="text-xs uppercase tracking-[0.2em] text-apus-muted">
                  Coafor
                </p>
                <p className="mt-1 text-sm text-apus-ink">
                  Colorări, balayage, coafuri pentru eveniment.
                </p>
              </div>
              <div className="floating-badge">
                <p className="text-xs uppercase tracking-[0.2em] text-apus-muted">
                  Manichiură
                </p>
                <p className="mt-1 text-sm text-apus-ink">
                  Manichiură clasică & tehnică, forme precise.
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="card-split h-full p-6">
              <div className="flex h-full flex-col justify-between gap-8">
                <div className="space-y-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-apus-muted">
                    Pentru cine e Apus Studio
                  </p>
                  <p className="text-sm text-apus-ink">
                    Pentru cei care vor un{" "}
                    <span className="text-gradient-rose">
                      look îngrijit, dar nu rigid
                    </span>
                    . Pentru clienții care apreciază detalii mici – mânerul
                    foarfecii, modul în care cade lumina, cafeaua primită la
                    intrare.
                  </p>
                </div>
                <div className="space-y-3">
                  <p className="text-xs uppercase tracking-[0.2em] text-apus-muted">
                    Orar orientativ
                  </p>
                  <div className="grid grid-cols-2 gap-3 text-xs text-apus-muted">
                    <div>
                      <p>Luni – Vineri</p>
                      <p className="text-apus-ink">09:00 – 20:00</p>
                    </div>
                    <div>
                      <p>Sâmbătă</p>
                      <p className="text-apus-ink">09:00 – 16:00</p>
                    </div>
                    <div>
                      <p>Duminică</p>
                      <p className="text-apus-ink">Închis</p>
                    </div>
                    <div>
                      <p className="text-[11px]">
                        Programările se confirmă telefonic.
                      </p>
                    </div>
                  </div>
                  <Link href="/despre-noi" className="btn-ghost mt-2 w-full">
                    Povestea salonului
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell pt-4">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.2fr)]">
          <div className="space-y-4">
            <span className="tag-pill">Servicii principale</span>
            <h2 className="font-display text-2xl text-apus-ink sm:text-3xl">
              Alege-ți ritualul preferat.
            </h2>
            <p className="max-w-md text-sm text-apus-muted">
              Fiecare serviciu are un ritm propriu: liniștea spălării pe cap,
              precizia unei linii de barbă, timpul de așteptare al ojei.
              Sincronizăm toate acestea cu programul tău.
            </p>
            <div className="flex flex-wrap gap-3 text-xs">
              <Link href="/servicii/frizerie" className="service-pill">
                Frizerie & barbă
              </Link>
              <Link href="/servicii/coafor" className="service-pill">
                Coafor & colorări
              </Link>
              <Link href="/servicii/manichiura" className="service-pill">
                Manichiură & unghii tehnice
              </Link>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="floating-badge col-span-2">
              <p className="text-xs uppercase tracking-[0.2em] text-apus-muted">
                De ce ne aleg clienții
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-apus-ink">
                <li>Consultanță înainte de fiecare schimbare de look.</li>
                <li>Produse profesionale și instrumente bine întreținute.</li>
                <li>Respect pentru timp – lucrăm doar cu programare.</li>
              </ul>
            </div>
            <div className="floating-badge">
              <p className="text-xs uppercase tracking-[0.2em] text-apus-muted">
                Locație
              </p>
              <p className="mt-1 text-sm text-apus-ink">
                Str. Apusului 75, la câteva minute de Bd. Iuliu Maniu.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell pt-4">
        <div className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-3">
              <span className="tag-pill">Din galerie</span>
              <h2 className="font-display text-2xl text-apus-ink sm:text-3xl">
                Vezi cum arată atmosfera înainte să ajungi la salon.
              </h2>
            </div>
            <Link href="/galerie" className="btn-ghost text-xs">
              Deschide toată galeria
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-12">
            <div className="relative md:col-span-7">
              <img
                src="https://images.pexels.com/photos/30807418/pexels-photo-30807418/free-photo-of-cozy-evening-at-a-local-barber-shop.png?auto=compress&cs=tinysrgb&w=1600"
                alt="Barbershop cald, surprins în lumină de seară"
                className="h-64 w-full rounded-3xl object-cover shadow-panel-soft md:h-80"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 rounded-3xl border border-apus-outline/60" />
            </div>

            <div className="grid gap-4 md:col-span-5">
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/7755294/pexels-photo-7755294.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Foarfecă și pieptene de frizer pe stația de lucru"
                  className="h-32 w-full rounded-3xl object-cover shadow-panel-soft md:h-36"
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 rounded-3xl border border-apus-outline/60" />
              </div>
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/4969919/pexels-photo-4969919.jpeg?auto=compress&cs=tinysrgb&w=1600"
                  alt="Client cu tunsoare și barbă îngrijite, într-un salon modern"
                  className="h-32 w-full rounded-3xl object-cover shadow-panel-soft md:h-36"
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 rounded-3xl border border-apus-outline/60" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

