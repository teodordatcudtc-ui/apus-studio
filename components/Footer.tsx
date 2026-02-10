import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-10 border-t border-apus-outline/70 bg-gradient-to-t from-black/70 via-apus-bg to-transparent">
      <div className="section-shell flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div className="max-w-sm space-y-3">
          <span className="tag-pill">Strada Apusului 75 · București</span>
          <h2 className="font-display text-3xl text-apus-ink">
            Programări care respectă timpul tău.
          </h2>
          <p className="text-sm text-apus-muted">
            Suntem la câteva minute de mers de stațiile principale din Militari.{" "}
            <span className="text-apus-ink">Parcare în fața salonului.</span>
          </p>
        </div>
        <div className="space-y-4 text-sm text-apus-muted">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-[0.2em] text-apus-muted">
              Contact
            </p>
            <Link
              href="tel:0764573546"
              className="block text-apus-ink hover:text-apus-gold"
            >
              0764 573 546
            </Link>
            <p>Strada Apusului 75, 062289 București</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <Link href="/legal" className="hover:text-apus-ink">
              Politică de confidențialitate & Termeni
            </Link>
            <span className="h-1 w-1 rounded-full bg-apus-outline" />
            <span className="text-apus-muted">
              © {new Date().getFullYear()} Apus Studio.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

