import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Frizerie & barbă",
  description:
    "Tunsori masculine, fade-uri curate și styling de barbă la Apus Studio, în Militari."
};

export default function FrizeriePage() {
  return (
    <div className="section-shell pt-16">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-start">
        <div className="space-y-6">
          <div className="space-y-3">
            <span className="tag-pill">Servicii · Frizerie & barbă</span>
            <h1 className="font-display text-3xl text-apus-ink sm:text-4xl">
              Linii curate, fade-uri care se pierd în umbră, barbă sculptată.
            </h1>
          </div>
          <p className="max-w-2xl text-sm leading-relaxed text-apus-muted sm:text-base">
            Frizeria de la Apus Studio este pentru bărbați care vor un look
            proaspăt, dar nu artificial. Începem cu consultanță rapidă, analizăm
            direcția de creștere a părului și forma feței, apoi propunem
            variante potrivite: de la tuns clasic la skin fade modern.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="floating-badge">
              <p className="text-xs uppercase tracking-[0.2em] text-apus-muted">
                Tuns
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-apus-ink">
                <li>Tuns clasic</li>
                <li>Fade / skin fade</li>
                <li>Tuns mașină + finisare foarfecă</li>
              </ul>
            </div>
            <div className="floating-badge">
              <p className="text-xs uppercase tracking-[0.2em] text-apus-muted">
                Barbă
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-apus-ink">
                <li>Contur cu brici</li>
                <li>Modelare & stilizare barbă</li>
                <li>Îngrijire bărbierit</li>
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
                <p>Tuns bărbați</p>
                <p className="text-xs text-apus-muted">30–45 min</p>
              </div>
              <p className="text-gradient-gold font-semibold">— lei</p>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-apus-bg/40 px-4 py-3">
              <div>
                <p>Tuns + barbă</p>
                <p className="text-xs text-apus-muted">45–60 min</p>
              </div>
              <p className="text-gradient-gold font-semibold">— lei</p>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-apus-bg/40 px-4 py-3">
              <div>
                <p>Modelare barbă</p>
                <p className="text-xs text-apus-muted">20–30 min</p>
              </div>
              <p className="text-gradient-gold font-semibold">— lei</p>
            </div>
          </div>
          <p className="mt-4 text-xs text-apus-muted">
            Prețurile și pachetele disponibile pot fi verificate și
            actualizate direct la salon sau telefonic, în funcție de tipul de
            serviciu și de stilistul ales.
          </p>
        </div>
      </div>
    </div>
  );
}

