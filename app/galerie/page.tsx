import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Galerie",
  description:
    "Galerie foto Apus Studio – detalii de salon, tunsori, coafuri și manichiuri surprinse în lumină caldă."
};

const blocks = [
  {
    title: "Spațiul",
    subtitle: "Fațada din lemn, interiorul cald și detaliile inspirate de chalet."
  },
  {
    title: "Frizerie",
    subtitle:
      "Tunsori fade, linii curate și contraste discrete – gândite să arate bine și după câteva zile."
  },
  {
    title: "Coafor",
    subtitle:
      "Reflexii calde, șuvițe fine și volume controlate. Păr care prinde frumos lumina de seară."
  },
  {
    title: "Manichiură",
    subtitle:
      "Unghii tehnice, forme precise, suprafețe lucioase sau mate – fără încărcare inutilă."
  }
];

export default function GalleryPage() {
  return (
    <div className="section-shell pt-16">
      <div className="space-y-10">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end">
          <div className="space-y-4">
            <span className="tag-pill">Galerie · Atmosferă & detalii</span>
            <h1 className="font-display text-3xl text-apus-ink sm:text-4xl">
              Un salon de cartier surprins ca într-un editorial foto.
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-apus-muted sm:text-base">
              Layout-ul galeriei este gândit ca un mozaic: imagini mari, cadre
              înguste, close-up-uri de texturi – exact vibe-ul cald și urban
              al salonului Apus Studio.
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-6">
          <div className="relative md:col-span-4">
            <img
              src="https://images.pexels.com/photos/30807418/pexels-photo-30807418/free-photo-of-cozy-evening-at-a-local-barber-shop.png?auto=compress&cs=tinysrgb&w=1600"
              alt="Fațada și interiorul cald al unui barbershop, cu lumină de seară"
              className="h-72 w-full rounded-3xl object-cover shadow-panel-soft"
              loading="lazy"
            />
            <div className="pointer-events-none absolute inset-0 rounded-3xl border border-apus-outline/60" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(245,193,92,0.22),transparent_55%)] opacity-80 mix-blend-soft-light" />
            <div className="absolute bottom-5 left-5 max-w-xs rounded-3xl bg-apus-bg/80 px-5 py-4 text-xs text-apus-muted backdrop-blur">
              <p className="text-[11px] uppercase tracking-[0.2em] text-apus-gold-soft">
                {blocks[0].title}
              </p>
              <p className="mt-1.5 text-apus-ink">{blocks[0].subtitle}</p>
            </div>
          </div>

          <div className="relative md:col-span-2">
            <img
              src="https://images.pexels.com/photos/7755294/pexels-photo-7755294.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Foarfecă și pieptene de frizer, detaliu pe stația de lucru"
              className="h-72 w-full rounded-3xl object-cover shadow-panel-soft"
              loading="lazy"
            />
            <div className="absolute inset-0 rounded-3xl border border-apus-outline/60" />
            <div className="absolute bottom-4 left-4 right-4 rounded-3xl bg-apus-bg/85 px-4 py-3 text-xs text-apus-muted backdrop-blur">
              <p className="text-[11px] uppercase tracking-[0.2em] text-apus-gold-soft">
                {blocks[1].title}
              </p>
              <p className="mt-1 text-apus-ink">{blocks[1].subtitle}</p>
            </div>
          </div>

          <div className="relative md:col-span-3">
            <img
              src="https://images.pexels.com/photos/4969919/pexels-photo-4969919.jpeg?auto=compress&cs=tinysrgb&w=1600"
              alt="Client cu barbă îngrijită și tunsoare modernă, privire laterală"
              className="h-80 w-full rounded-3xl object-cover shadow-panel-soft"
              loading="lazy"
            />
            <div className="absolute inset-0 rounded-3xl border border-apus-outline/60" />
            <div className="absolute top-4 left-4 max-w-xs rounded-3xl bg-apus-bg/85 px-4 py-3 text-xs text-apus-muted backdrop-blur">
              <p className="text-[11px] uppercase tracking-[0.2em] text-apus-gold-soft">
                {blocks[2].title}
              </p>
              <p className="mt-1 text-apus-ink">{blocks[2].subtitle}</p>
            </div>
          </div>

          <div className="relative md:col-span-3">
            <img
              src="https://images.pexels.com/photos/167964/pexels-photo-167964.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Mână în prim‑plan, detaliu care poate reprezenta o manichiură discretă"
              className="h-80 w-full rounded-3xl object-cover shadow-panel-soft"
              loading="lazy"
            />
            <div className="absolute inset-0 rounded-3xl border border-apus-outline/60" />
            <div className="absolute bottom-5 right-5 max-w-xs rounded-3xl bg-apus-bg/85 px-4 py-3 text-xs text-apus-muted backdrop-blur">
              <p className="text-[11px] uppercase tracking-[0.2em] text-apus-gold-soft">
                {blocks[3].title}
              </p>
              <p className="mt-1 text-apus-ink">{blocks[3].subtitle}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

