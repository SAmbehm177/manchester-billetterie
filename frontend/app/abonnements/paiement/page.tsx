"use client";

import Navbar from "@/components/Navbar";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import api from "@/lib/axios";

const PLANS = [
  {
    key: "standard",
    label: "Standard",
    prix: 40000,
    avantages: [
      "Accès prioritaire à la billetterie",
      "10% de réduction en boutique",
      "Magazine digital",
    ],
  },
  {
    key: "premium",
    label: "Premium",
    prix: 75000,
    avantages: [
      "Accès prioritaire +",
      "20% de réduction en boutique",
      "Contenus exclusifs",
      "Visite stade offerte",
    ],
  },
  {
    key: "elite",
    label: "Elite",
    prix: 150000,
    avantages: [
      "Accès garanti",
      "30% de réduction en boutique",
      "Expérience jour de match",
      "Rencontres joueurs",
    ],
  },
] as const;

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedPlanKey = searchParams.get("plan") ?? "premium";
  const plan = PLANS.find((item) => item.key === selectedPlanKey) ?? PLANS[1];

  const [form, setForm] = useState({
    nomProprietaire: "",
    numeroCarte: "",
    dateExpiration: "",
    cvv: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const response = await api.post("/subscriptions/checkout", {
        categorie: plan.key,
        methode_paiement: "card",
        nom_proprietaire: form.nomProprietaire,
        numero_carte: form.numeroCarte,
        date_expiration: form.dateExpiration,
        cvv: form.cvv,
      });

      setSuccess(response.data.message);
      setForm({
        nomProprietaire: "",
        numeroCarte: "",
        dateExpiration: "",
        cvv: "",
      });
    } catch (err: any) {
      setError(err.response?.data?.error ?? "Le paiement n’a pas pu être confirmé.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main style={{ backgroundColor: "var(--bg-secondary)" }} className="min-h-screen px-6 py-16">
        <div className="max-w-6xl mx-auto grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <section
            style={{ backgroundColor: "var(--bg-card)", border: "0.5px solid var(--border)" }}
            className="rounded-2xl p-8"
          >
            <p style={{ color: "var(--accent)" }} className="text-xs tracking-widest mb-3">
              PAIEMENT
            </p>
            <h1 className="text-white text-3xl font-black uppercase mb-4">
              Paiement sécurisé du plan {plan.label}
            </h1>
            <p style={{ color: "var(--text-secondary)" }} className="text-sm leading-7">
              Ce flux est livré en mode sandbox : les données de carte sont validées côté application pour simuler un paiement réussi.
            </p>

            <div className="mt-8 rounded-xl p-5" style={{ backgroundColor: "var(--bg-secondary)", border: "0.5px solid var(--border)" }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white text-xs tracking-widest uppercase">Abonnement</p>
                  <p className="text-white font-semibold text-lg">{plan.label}</p>
                </div>
                <div className="text-right">
                  <p className="text-white text-3xl font-black">£{plan.prix.toLocaleString("fr-FR")}</p>
                  <p style={{ color: "var(--text-muted)" }} className="text-sm">
                    / an
                  </p>
                </div>
              </div>
              <ul className="mt-6 space-y-3">
                {plan.avantages.map((avantage) => (
                  <li key={avantage} className="flex items-start gap-3 text-sm" style={{ color: "var(--text-secondary)" }}>
                    <span style={{ color: "var(--accent)" }} className="mt-1">
                      ✓
                    </span>
                    <span>{avantage}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section
            style={{ backgroundColor: "var(--bg-card)", border: "0.5px solid var(--border)" }}
            className="rounded-2xl p-8"
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {error && (
                <div className="rounded-lg px-4 py-3 text-sm" style={{ backgroundColor: "#2a1020", border: "0.5px solid var(--accent)", color: "var(--accent)" }}>
                  {error}
                </div>
              )}

              {success && (
                <div className="rounded-lg px-4 py-3 text-sm" style={{ backgroundColor: "#11211c", border: "0.5px solid #2dd4bf", color: "#6ee7b7" }}>
                  {success}
                </div>
              )}

              <div className="flex flex-col gap-2">
                <label className="text-xs tracking-widest uppercase" style={{ color: "var(--text-secondary)" }}>
                  Nom du titulaire
                </label>
                <input
                  required
                  value={form.nomProprietaire}
                  onChange={(event) => setForm((prev) => ({ ...prev, nomProprietaire: event.target.value }))}
                  className="rounded-lg px-3 py-2.5 text-sm outline-none"
                  style={{ backgroundColor: "var(--bg-secondary)", border: "0.5px solid var(--border)", color: "var(--text-primary)" }}
                  placeholder="John Doe"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs tracking-widest uppercase" style={{ color: "var(--text-secondary)" }}>
                  Numéro de carte
                </label>
                <input
                  required
                  inputMode="numeric"
                  value={form.numeroCarte}
                  onChange={(event) => setForm((prev) => ({ ...prev, numeroCarte: event.target.value }))}
                  className="rounded-lg px-3 py-2.5 text-sm outline-none"
                  style={{ backgroundColor: "var(--bg-secondary)", border: "0.5px solid var(--border)", color: "var(--text-primary)" }}
                  placeholder="4242 4242 4242 4242"
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label className="text-xs tracking-widest uppercase" style={{ color: "var(--text-secondary)" }}>
                    Date d’expiration
                  </label>
                  <input
                    required
                    value={form.dateExpiration}
                    onChange={(event) => setForm((prev) => ({ ...prev, dateExpiration: event.target.value }))}
                    className="rounded-lg px-3 py-2.5 text-sm outline-none"
                    style={{ backgroundColor: "var(--bg-secondary)", border: "0.5px solid var(--border)", color: "var(--text-primary)" }}
                    placeholder="MM/AA"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs tracking-widest uppercase" style={{ color: "var(--text-secondary)" }}>
                    CVV
                  </label>
                  <input
                    required
                    inputMode="numeric"
                    value={form.cvv}
                    onChange={(event) => setForm((prev) => ({ ...prev, cvv: event.target.value }))}
                    className="rounded-lg px-3 py-2.5 text-sm outline-none"
                    style={{ backgroundColor: "var(--bg-secondary)", border: "0.5px solid var(--border)", color: "var(--text-primary)" }}
                    placeholder="123"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 text-xs tracking-widest font-semibold rounded-lg transition-opacity disabled:opacity-60"
                style={{ backgroundColor: "var(--accent)", color: "white" }}
              >
                {loading ? "TRAITEMENT EN COURS..." : `PAYER £${plan.prix.toLocaleString("fr-FR")}`}
              </button>

              <button
                type="button"
                onClick={() => router.push("/abonnements")}
                className="w-full py-3 text-xs tracking-widest font-semibold rounded-lg"
                style={{ border: "0.5px solid var(--border)", color: "var(--text-secondary)" }}
              >
                RETOUR AUX ABONNEMENTS
              </button>
            </form>
          </section>
        </div>
      </main>
    </>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" style={{ backgroundColor: "var(--bg-secondary)" }} />}> 
      <CheckoutContent />
    </Suspense>
  );
}
