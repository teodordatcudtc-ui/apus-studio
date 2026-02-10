import type { Metadata } from "next";
import "./globals.css";
import { ReactNode } from "react";
import { MainNav } from "../components/MainNav";
import { Footer } from "../components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.apusstudio.ro"),
  title: {
    default: "Apus Studio – Coafor, Frizerie & Manichiură în Militari",
    template: "%s | Apus Studio"
  },
  description:
    "Apus Studio – coafor, frizerie și manichiură în Militari, Strada Apusului 75, București. Tunsori precise, styling modern și îngrijire premium a unghiilor.",
  openGraph: {
    title: "Apus Studio – Coafor, Frizerie & Manichiură",
    description:
      "Experiență premium de beauty & grooming în inima cartierului Militari, pe Strada Apusului 75.",
    url: "https://www.apusstudio.ro",
    siteName: "Apus Studio",
    locale: "ro_RO",
    type: "website"
  },
  alternates: {
    canonical: "/"
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ro">
      <body className="bg-apus-bg text-apus-ink">
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "HairSalon",
              name: "Apus Studio",
              description:
                "Apus Studio – coafor, frizerie și manichiură în Militari, Strada Apusului 75, București.",
              telephone: "+40-764-573-546",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Strada Apusului 75",
                addressLocality: "București",
                postalCode: "062289",
                addressCountry: "RO"
              },
              url: "https://www.apusstudio.ro",
              sameAs: [] as string[]
            })
          }}
        />
        <div className="noise-overlay" aria-hidden="true" />
        <div className="relative flex min-h-screen flex-col">
          <header className="sticky top-0 z-30">
            <div className="relative mx-auto flex max-w-screen-2xl items-center px-4 py-1 sm:px-8 sm:py-2 lg:px-10">
              <MainNav />
            </div>
          </header>
          <main className="flex-1 pb-24">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}

