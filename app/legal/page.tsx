import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Legal · Privacy & Terms",
  description:
    "Informații legale Apus Studio – politică de confidențialitate, termeni și condiții de utilizare a site-ului."
};

export default function LegalPage() {
  return (
    <div className="section-shell pt-16">
      <div className="mb-8 space-y-3">
        <span className="tag-pill">Informații legale</span>
        <h1 className="font-display text-3xl text-apus-ink sm:text-4xl">
          Politică de confidențialitate & Termeni de utilizare
        </h1>
        <p className="max-w-2xl text-sm text-apus-muted">
          Textul de mai jos este un model orientativ. Recomandăm să fie revizuit
          de un specialist juridic și adaptat la modul în care Apus Studio
          procesează efectiv datele clienților.
        </p>
      </div>

      <div className="legal-prose max-w-3xl text-left">
        <h2>1. Datele de contact ale operatorului</h2>
        <p>
          Acest site este operat de <strong>Apus Studio</strong>, salon de
          coafor, frizerie și manichiură situat în Strada Apusului 75, 062289
          București. Pentru orice întrebare legată de datele tale personale ne
          poți contacta la numărul de telefon <strong>0764 573 546</strong>.
        </p>

        <h2>2. Ce date colectăm</h2>
        <p>
          Prin intermediul formularului de contact colectăm următoarele
          informații: nume, număr de telefon, serviciul dorit și mesajul pe
          care ni-l transmiți. Aceste date sunt folosite exclusiv pentru a te
          contacta în vederea stabilirii sau confirmării unei programări.
        </p>

        <h2>3. Temeiul legal</h2>
        <p>
          Prelucrarea datelor are la bază interesul nostru legitim de a răspunde
          solicitărilor tale și, după caz, de a executa o relație contractuală
          (programarea la salon).
        </p>

        <h2>4. Durata stocării</h2>
        <p>
          Datele transmise prin formularul de contact sunt păstrate pe perioada
          necesară pentru gestionarea programărilor și, dacă devii client
          recurent, pe durata relației cu salonul, în limitele prevăzute de
          legislația în vigoare.
        </p>

        <h2>5. Drepturile tale</h2>
        <p>
          Ai dreptul de acces, rectificare, ștergere, restricționare a
          prelucrării, opoziție, precum și dreptul de a depune o plângere la
          autoritatea de supraveghere. Pentru exercitarea acestor drepturi ne
          poți contacta telefonic sau printr-un mesaj trimis prin formular.
        </p>

        <h2>6. Cookie-uri și tracking</h2>
        <p>
          În acest moment, site-ul poate funcționa fără cookie-uri de tracking
          complexe. Dacă vei adăuga ulterior instrumente de analiză (Google
          Analytics etc.), această secțiune trebuie actualizată conform
          politicilor respective.
        </p>

        <h2>7. Termeni de utilizare a site-ului</h2>
        <p>
          Conținutul site-ului (texte, imagini, elemente grafice) aparține Apus
          Studio și nu poate fi preluat fără acordul nostru expres. Programările
          realizate prin site devin ferme doar după confirmarea telefonică din
          partea salonului.
        </p>

        <h2>8. Actualizări</h2>
        <p>
          Ne rezervăm dreptul de a actualiza periodic această pagină. Versiunea
          curentă este un șablon de lucru și trebuie validată înainte de
          lansarea oficială a site-ului.
        </p>
      </div>
    </div>
  );
}

