import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Coafor & colorări",
  description:
    "Coafor și colorări personalizate la Apus Studio: balayage, nuanțe calde și coafuri de eveniment."
};

export default function CoaforPage() {
  return (
    <div className="section-shell pt-16">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-start">
        <div className="space-y-6">
          <div className="space-y-3">
            <span className="tag-pill">Servicii · Coafor & colorări</span>
            <h1 className="font-display text-3xl text-apus-ink sm:text-4xl">
              Păr care prinde lumina de apus, nuanțe calde și texturi fluide.
            </h1>
          </div>
          <p className="max-w-2xl text-sm leading-relaxed text-apus-muted sm:text-base">
            Lucrăm cu atenție la detalii: de la spălarea relaxantă, până la
            uscarea finală. Fie că vrei o schimbare de culoare, un balayage
            discret sau o coafură de eveniment, îți explicăm pașii și
            rezultatul așteptat înainte să începem.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="floating-badge">
              <p className="text-xs uppercase tracking-[0.2em] text-apus-muted">
                Colorări
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-apus-ink">
                <li>Vopsit complet</li>
                <li>Rădăcini & refresh culoare</li>
                <li>Balayage / șuvițe fine</li>
              </ul>
            </div>
            <div className="floating-badge">
              <p className="text-xs uppercase tracking-[0.2em] text-apus-muted">
                Styling
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-apus-ink">
                <li>Coafuri pentru eveniment</li>
                <li>Ondulat / îndreptat cu protecție termică</li>
                <li>Tratament + coafare lejeră</li>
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
                <p>Spălat + coafat</p>
                <p className="text-xs text-apus-muted">30–45 min</p>
              </div>
              <p className="text-gradient-gold font-semibold">— lei</p>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-apus-bg/40 px-4 py-3">
              <div>
                <p>Vopsit complet</p>
                <p className="text-xs text-apus-muted">90–120 min</p>
              </div>
              <p className="text-gradient-gold font-semibold">— lei</p>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-apus-bg/40 px-4 py-3">
              <div>
                <p>Balayage / șuvițe</p>
                <p className="text-xs text-apus-muted">120–180 min</p>
              </div>
              <p className="text-gradient-gold font-semibold">— lei</p>
            </div>
          </div>
          <p className="mt-4 text-xs text-apus-muted">
            Include aici prețurile reale, brandurile de produse folosite și
            eventualele tratamente de îngrijire a părului.
          </p>
        </div>
      </div>
    </div>
  );
}

