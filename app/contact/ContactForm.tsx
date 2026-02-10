"use client";

import { useState } from "react";

type FormState = {
  nume: string;
  telefon: string;
  serviciu: string;
  mesaj: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  nume: "",
  telefon: "",
  serviciu: "",
  mesaj: ""
};

export function ContactForm() {
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">(
    "idle"
  );

  function validate(): boolean {
    const next: Errors = {};
    if (!values.nume.trim()) next.nume = "Te rugăm să ne spui cum te cheamă.";
    if (!values.telefon.trim()) {
      next.telefon = "Numărul de telefon este obligatoriu pentru programare.";
    } else if (!/^[0-9+ ]{6,}$/.test(values.telefon.trim())) {
      next.telefon = "Introdu un număr de telefon valid.";
    }
    if (!values.serviciu) next.serviciu = "Alege serviciul dorit.";
    if (!values.mesaj.trim()) next.mesaj = "Spune-ne câteva detalii.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values)
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setValues(initialState);
      setErrors({});
    } catch {
      setStatus("error");
    }
  }

  function handleChange(
    field: keyof FormState,
    value: string
  ): void {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-3xl border border-apus-outline bg-apus-surface-soft/80 p-6 shadow-panel-soft backdrop-blur"
      aria-describedby="form-status"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="nume"
            className="block text-xs font-medium uppercase tracking-[0.2em] text-apus-muted"
          >
            Nume complet
          </label>
          <input
            id="nume"
            name="nume"
            type="text"
            autoComplete="name"
            className="mt-1 w-full rounded-2xl border border-apus-outline bg-apus-bg/60 px-3 py-2.5 text-sm text-apus-ink outline-none ring-0 transition focus:border-apus-gold focus:ring-1 focus:ring-apus-gold"
            value={values.nume}
            onChange={(e) => handleChange("nume", e.target.value)}
            aria-invalid={!!errors.nume}
            aria-describedby={errors.nume ? "nume-eroare" : undefined}
          />
          {errors.nume && (
            <p
              id="nume-eroare"
              className="mt-1 text-xs text-rose-300"
              role="alert"
            >
              {errors.nume}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="telefon"
            className="block text-xs font-medium uppercase tracking-[0.2em] text-apus-muted"
          >
            Telefon
          </label>
          <input
            id="telefon"
            name="telefon"
            type="tel"
            autoComplete="tel"
            className="mt-1 w-full rounded-2xl border border-apus-outline bg-apus-bg/60 px-3 py-2.5 text-sm text-apus-ink outline-none ring-0 transition focus:border-apus-gold focus:ring-1 focus:ring-apus-gold"
            value={values.telefon}
            onChange={(e) => handleChange("telefon", e.target.value)}
            aria-invalid={!!errors.telefon}
            aria-describedby={errors.telefon ? "telefon-eroare" : undefined}
          />
          {errors.telefon && (
            <p
              id="telefon-eroare"
              className="mt-1 text-xs text-rose-300"
              role="alert"
            >
              {errors.telefon}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="serviciu"
          className="block text-xs font-medium uppercase tracking-[0.2em] text-apus-muted"
        >
          Serviciu dorit
        </label>
        <select
          id="serviciu"
          name="serviciu"
          className="mt-1 w-full rounded-2xl border border-apus-outline bg-apus-bg/60 px-3 py-2.5 text-sm text-apus-ink outline-none ring-0 transition focus:border-apus-gold focus:ring-1 focus:ring-apus-gold"
          value={values.serviciu}
          onChange={(e) => handleChange("serviciu", e.target.value)}
          aria-invalid={!!errors.serviciu}
          aria-describedby={errors.serviciu ? "serviciu-eroare" : undefined}
        >
          <option value="">Selectează...</option>
          <option value="frizerie">Frizerie & barbă</option>
          <option value="coafor">Coafor & colorări</option>
          <option value="manichiura">Manichiură & unghii tehnice</option>
          <option value="pachet">Pachet combinat</option>
        </select>
        {errors.serviciu && (
          <p
            id="serviciu-eroare"
            className="mt-1 text-xs text-rose-300"
            role="alert"
          >
            {errors.serviciu}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="mesaj"
          className="block text-xs font-medium uppercase tracking-[0.2em] text-apus-muted"
        >
          Detalii programare
        </label>
        <textarea
          id="mesaj"
          name="mesaj"
          rows={4}
          className="mt-1 w-full rounded-2xl border border-apus-outline bg-apus-bg/60 px-3 py-2.5 text-sm text-apus-ink outline-none ring-0 transition focus:border-apus-gold focus:ring-1 focus:ring-apus-gold"
          value={values.mesaj}
          onChange={(e) => handleChange("mesaj", e.target.value)}
          aria-invalid={!!errors.mesaj}
          aria-describedby={errors.mesaj ? "mesaj-eroare" : undefined}
        />
        {errors.mesaj && (
          <p
            id="mesaj-eroare"
            className="mt-1 text-xs text-rose-300"
            role="alert"
          >
            {errors.mesaj}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="btn-primary"
          disabled={status === "sending"}
        >
          {status === "sending" ? "Se trimite..." : "Trimite cererea de programare"}
        </button>
        <a
          href="tel:0764573546"
          className="btn-ghost text-xs"
        >
          Sau sună direct: 0764 573 546
        </a>
      </div>

      <p
        id="form-status"
        className="text-xs text-apus-muted"
        aria-live="polite"
      >
        {status === "success" &&
          "Am înregistrat mesajul. Îți vom răspunde sau te vom suna pentru confirmare."}
        {status === "error" &&
          "A apărut o problemă tehnică. Poți încerca din nou sau să ne suni direct."}
      </p>
    </form>
  );
}

