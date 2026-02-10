import type { Metadata } from "next";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactează Apus Studio pentru programări la coafor, frizerie și manichiură în Militari, București."
};

export default function ContactPage() {
  return (
    <div className="section-shell pt-16">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-start">
        <div className="space-y-6">
          <div className="space-y-3">
            <span className="tag-pill">Contact & programări</span>
            <h1 className="font-display text-3xl text-apus-ink sm:text-4xl">
              Scrie-ne câteva detalii, iar noi revenim cu o confirmare reală,
              nu automată.
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-apus-muted sm:text-base">
              Cu cât ne spui mai clar ce îți dorești – frizerie, coafor,
              manichiură sau pachet – cu atât îți putem propune un interval
              potrivit și persoana din echipă care se potrivește cel mai bine
              cu stilul tău.
            </p>
          </div>
          <ContactForm />
        </div>

        <div className="space-y-5">
          <div className="floating-badge space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-apus-muted">
              Date de contact
            </p>
            <div className="space-y-1 text-sm text-apus-ink">
              <p>
                Telefon:{" "}
                <a href="tel:0764573546" className="text-apus-gold">
                  0764 573 546
                </a>
              </p>
              <p>Adresă: Strada Apusului 75, 062289 București</p>
            </div>
            <p className="text-xs text-apus-muted">
              Programările online sunt confirmate telefonic înainte de vizită.
            </p>
          </div>

          <div className="rounded-3xl border border-apus-outline bg-apus-surface-soft/80 p-2 shadow-panel-soft">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[1.4rem]">
              {/* Google Maps Embed – poți ajusta dimensiunile în CSS, codul rămâne identic */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d8787.414458594443!2d26.021898991542006!3d44.43384604369278!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b2019e20e184e9%3A0xb255d9d9fd951474!2sApus%20Studio!5e0!3m2!1sen!2sro!4v1770714311571!5m2!1sen!2sro"
                width="600"
                height="450"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                aria-label="Harta cu locația Apus Studio pe Strada Apusului 75 din București"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

