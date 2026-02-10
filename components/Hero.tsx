"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export function Hero() {
  return (
    <section className="section-shell pt-8 sm:pt-10 lg:pt-16">
      <div className="grid-split items-center gap-14 lg:items-stretch">
        <div className="relative flex flex-col justify-center space-y-8">
          <span className="tag-pill w-fit">
            Militari · Strada Apusului 75 · București
          </span>
          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="stroke-title font-display text-4xl leading-tight text-apus-ink sm:text-5xl lg:text-[3.4rem]"
            >
              <span className="text-gradient-gold">Tăieturi precise,</span>{" "}
              reflexii calde de apus și{" "}
              <span className="text-gradient-rose">detalii impecabile</span>.
            </motion.h1>
            <p className="max-w-xl text-sm leading-relaxed text-apus-muted sm:text-base">
              Apus Studio este salonul de{" "}
              <span className="text-apus-ink">
                coafor, frizerie și manichiură
              </span>{" "}
              unde vibe-ul de cartier se întâlnește cu un standard premium de
              îngrijire. Lumini calde, lemn, texturi naturale – și o echipă
              care știe să asculte.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link href="/contact" className="btn-primary">
              Programează-te online
              <span className="text-xs">· 0764 573 546</span>
            </Link>
            <Link href="/servicii" className="btn-ghost">
              Vezi serviciile
            </Link>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative"
        >
          <div className="card-split h-full">
            <div className="relative h-full min-h-[340px] overflow-hidden">
              <img
                src="https://images.pexels.com/photos/30807418/pexels-photo-30807418/free-photo-of-cozy-evening-at-a-local-barber-shop.png?auto=compress&cs=tinysrgb&w=1600"
                alt="Interior de barbershop cald, cu lumini aurii și clienți în scaune"
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-transparent to-apus-gold/15" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(245,193,92,0.28),transparent_55%),radial-gradient(circle_at_bottom,_rgba(0,0,0,0.8),transparent_60%)]" />
              <div className="absolute inset-x-8 bottom-5 flex items-end justify-between gap-6">
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-[0.25em] text-apus-muted">
                    Apus Studio
                  </p>
                  <p className="max-w-[14rem] text-sm text-apus-ink/90">
                    Salon intim, cu lumină caldă și detalii de lemn care fac
                    fiecare vizită să pară o ieșire din oraș.
                  </p>
                </div>
                <div className="floating-badge w-44 text-xs text-apus-muted">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-apus-gold-soft">
                    Programări azi
                  </p>
                  <p className="mt-1 text-apus-ink">
                    09:00 – 20:00{" "}
                    <span className="text-apus-muted">(în funcție de stilist)</span>
                  </p>
                  <p className="mt-2 text-[11px]">
                    Str. Apusului 75 · Militari
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

