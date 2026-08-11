"use client";

import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";
import api from "@/lib/axios";
import { useState } from "react";

export default function PanierPage() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { items, retirerDuPanier, viderPanier, total } = useCartStore();
  const [chargement, setChargement] = useState(false);
  const [erreur, setErreur] = useState("");

  const handleConfirmer = async () => {
    if (!user) { router.push("/connexion"); return; }
    setChargement(true);
    setErreur("");

    try {
      for (const item of items) {
        await api.post("/tickets", {
          football_match_id: item.match.id,
          zone: item.zone,
          quantite: item.quantite,
        });
      }
      viderPanier();
      router.push("/compte/tickets");
    } catch (err: any) {
      setErreur(err.response?.data?.message ?? "Une erreur est survenue.");
    } finally {
      setChargement(false);
    }
  };

  return (
    <>
      <Navbar />
      <main
        style={{ backgroundColor: "var(--bg-secondary)" }}
        className="min-h-screen px-8 py-12"
      >
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-white font-black text-4xl uppercase">
                Votre{" "}
                <span style={{ color: "var(--accent)" }}>Panier</span>
              </h1>
            </div>
            {items.length > 0 && (
              <span style={{ color: "var(--text-muted)" }} className="text-xs tracking-widest">
                {items.reduce((acc, i) => acc + i.quantite, 0)} ARTICLE(S)
              </span>
            )}
          </div>

          {items.length === 0 ? (
            <div
              style={{ backgroundColor: "var(--bg-card)", border: "0.5px solid var(--border)" }}
              className="rounded-xl p-12 text-center"
            >
              <p style={{ color: "var(--text-muted)" }} className="text-sm mb-6">
                Votre panier est vide.
              </p>
              <button
                onClick={() => router.push("/matchs")}
                style={{ backgroundColor: "var(--accent)" }}
                className="px-8 py-3 text-white text-xs tracking-widest font-semibold rounded-lg hover:opacity-90 transition-opacity"
              >
                VOIR LES MATCHS
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {/* Articles */}
              {items.map((item) => (
                <div
                  key={`${item.match.id}-${item.zone}`}
                  style={{
                    backgroundColor: "var(--bg-card)",
                    border: "0.5px solid var(--border)",
                  }}
                  className="rounded-xl flex items-center gap-4 px-6 py-4"
                >
                  <div
                    style={{ backgroundColor: "var(--bg-secondary)", border: "0.5px solid var(--border)" }}
                    className="w-12 h-12 rounded-lg flex items-center justify-center text-white font-black text-xs flex-shrink-0"
                  >
                    {item.match.equipe_domicile === "manchester_united" ? "MU" : "MC"}
                  </div>

                  <div className="flex-1">
                    <div className="text-white font-semibold text-sm mb-1">
                      {item.match.equipe_domicile_label} vs {item.match.equipe_exterieure}
                    </div>
                    <div style={{ color: "var(--text-muted)" }} className="text-xs">
                      {item.zoneLabel} · {item.quantite} place(s) · £{item.prixUnite}/place
                    </div>
                  </div>

                  <div className="text-right mr-4">
                    <div style={{ color: "var(--accent)" }} className="text-xl font-black">
                      £{item.totalPrix}
                    </div>
                  </div>

                  <button
                    onClick={() => retirerDuPanier(item.match.id, item.zone)}
                    style={{ color: "var(--text-muted)", border: "0.5px solid var(--border)" }}
                    className="w-8 h-8 rounded-lg flex items-center justify-center hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all flex-shrink-0"
                  >
                    ×
                  </button>
                </div>
              ))}

              {/* Récap total */}
              <div
                style={{ backgroundColor: "var(--bg-card)", border: "0.5px solid var(--border)" }}
                className="rounded-xl px-6 py-5 mt-2"
              >
                {erreur && (
                  <div
                    style={{ color: "var(--accent)" }}
                    className="text-xs mb-4 text-center"
                  >
                    {erreur}
                  </div>
                )}

                <div className="flex justify-between items-center mb-6">
                  <span className="text-white font-semibold text-sm tracking-widest">
                    TOTAL ESTIMÉ
                  </span>
                  <span style={{ color: "var(--accent)" }} className="text-3xl font-black">
                    £{total()}
                  </span>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={viderPanier}
                    style={{ border: "0.5px solid var(--border)", color: "var(--text-secondary)" }}
                    className="flex-1 py-3 text-xs tracking-widest rounded-lg hover:border-white hover:text-white transition-all"
                  >
                    ANNULER
                  </button>
                  <button
                    onClick={handleConfirmer}
                    disabled={chargement}
                    style={{ backgroundColor: "var(--accent)" }}
                    className="flex-1 py-3 text-white text-xs tracking-widest font-semibold rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
                  >
                    {chargement ? "CONFIRMATION..." : "CONFIRMER LA RÉSERVATION"}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  );
}