import Link from "next/link";

export const metadata = {
  title: "Servicii",
  description:
    "Descoperă serviciile Apus Studio: frizerie, coafor și manichiură în Militari, București."
};

const services = [
  {
    slug: "frizerie",
    title: "Frizerie & barbă",
    accent: "Fade-uri curate, linii precise, barbă sculptată.",
    chips: ["Tuns clasic", "Skin fade", "Modelare barbă"]
  },
  {
    slug: "coafor",
    title: "Coafor & colorări",
    accent: "Culori calde, volume controlate, styling de eveniment.",
    chips: ["Balayage", "Vopsit rădăcini", "Coafuri festive"]
  },
  {
    slug: "manichiura",
    title: "Manichiură & unghii tehnice",
    accent: "Forme precise, culori bogate, rezistență îndelungată.",
    chips: ["Oja semipermanentă", "Gel & construcție", "Întreținere"]
  }
];

export default function ServicesPage() {
  return (
    <div className="section-shell pt-16">
      <div className="space-y-10">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div className="space-y-4">
            <span className="tag-pill">Servicii Apus Studio</span>
            <h1 className="font-display text-3xl text-apus-ink sm:text-4xl">
              Trei lumi într-un singur salon: frizerie, coafor, manichiură.
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-apus-muted sm:text-base">
              Poți veni doar pentru un tuns rapid sau pentru o transformare
              completă – important este să pleci cu un look care ți se
              potrivește. Am gândit servicii clare, pe înțelesul tuturor, cu
              explicații înainte de orice schimbare majoră.
            </p>
          </div>
          <div className="card-split p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-apus-muted">
              Cum lucrăm
            </p>
            <ul className="mt-3 space-y-1.5 text-sm text-apus-ink">
              <li>Discutăm câteva minute despre ce îți dorești.</li>
              <li>Recomandăm variante adaptate fizionomiei și stilului tău.</li>
              <li>
                Alegem împreună serviciul, durata și produsele potrivite.
              </li>
            </ul>
            <Link href="/contact" className="btn-ghost mt-4 w-full">
              Cere o recomandare personalizată
            </Link>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/servicii/${service.slug}`}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-apus-outline bg-gradient-to-b from-apus-surface via-apus-surface-soft to-[#160f17] p-6 shadow-panel-soft transition hover:-translate-y-1 hover:shadow-glow-gold"
            >
              <div className="space-y-3">
                <p className="text-xs uppercase tracking-[0.2em] text-apus-muted">
                  {service.title}
                </p>
                <p className="text-sm text-apus-ink">{service.accent}</p>
                <div className="flex flex-wrap gap-2 text-[11px] text-apus-muted">
                  {service.chips.map((chip) => (
                    <span key={chip} className="service-pill">
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between text-xs text-apus-muted">
                <span>Vezi detalii & prețuri</span>
                <span className="rounded-full bg-apus-bg/60 px-2 py-1 text-[10px] uppercase tracking-[0.18em] text-apus-gold">
                  Intră în secțiune
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

