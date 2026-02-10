import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Manichiură & unghii tehnice",
  description:
    "Manichiură clasică și tehnică, forme precise și culori intense la Apus Studio."
};

export default function ManichiuraPage() {
  return (
    <div className="section-shell pt-16">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-start">
        <div className="space-y-6">
          <div className="space-y-3">
            <span className="tag-pill">
              Servicii · Manichiură & unghii tehnice
            </span>
            <h1 className="font-display text-3xl text-apus-ink sm:text-4xl">
              Unghii lucrate cu răbdare, linii curate și forme care se văd
              frumos în lumină caldă.
            </h1>
          </div>
          <p className="max-w-2xl text-sm leading-relaxed text-apus-muted sm:text-base">
            Zona de manichiură din salon păstrează același vibe cald: masă
            luminoasă, scaun confortabil, spațiu aerisit. Lucrăm atât manichiură
            clasică, cât și tehnică – cu accent pe igienă, rezistență și
            proporții corecte.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="floating-badge">
              <p className="text-xs uppercase tracking-[0.2em] text-apus-muted">
                Manichiură
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-apus-ink">
                <li>Manichiură clasică</li>
                <li>Oja semipermanentă</li>
                <li>Întreținere unghii</li>
              </ul>
            </div>
            <div className="floating-badge">
              <p className="text-xs uppercase tracking-[0.2em] text-apus-muted">
                Tehnic
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-apus-ink">
                <li>Gel / acrylgel</li>
                <li>Construcție pe șablon</li>
                <li>
                  Nail art minimalist (detalii fine, linii subțiri, gradient)
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="card-split p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-apus-muted">
            Interval orientativ & prețuri (completabil ulterior)
          </p>
          <div className="mt-3 grid gap-3 text-sm text-apus-ink">
            <div className="flex items-center justify-between rounded-2xl bg-apus-bg/40 px-4 py-3">
              <div>
                <p>Manichiură clasică</p>
                <p className="text-xs text-apus-muted">40–60 min</p>
              </div>
              <p className="text-gradient-gold font-semibold">— lei</p>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-apus-bg/40 px-4 py-3">
              <div>
                <p>Semipermanent</p>
                <p className="text-xs text-apus-muted">60–90 min</p>
              </div>
              <p className="text-gradient-gold font-semibold">— lei</p>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-apus-bg/40 px-4 py-3">
              <div>
                <p>Construcție gel / acrylgel</p>
                <p className="text-xs text-apus-muted">120–180 min</p>
              </div>
              <p className="text-gradient-gold font-semibold">— lei</p>
            </div>
          </div>
          <p className="mt-4 text-xs text-apus-muted">
            Adaugă ulterior prețurile exacte, intervalele promoționale și
            eventualele abonamente pentru clientele fidele.
          </p>
        </div>
      </div>
    </div>
  );
}

