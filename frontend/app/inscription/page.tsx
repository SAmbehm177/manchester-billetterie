"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import api from "@/lib/axios";
import { useAuthStore } from "@/store/authStore";

export default function InscriptionPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    prenom: "",
    email: "",
    password: "",
    password_confirmation: "",
  });
  const [erreur, setErreur] = useState("");
  const [chargement, setChargement] = useState(false);
  const { setAuth } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setChargement(true);

    try {
      await api.post("/auth/register", form);
      
      // Connexion automatique après inscription
      const { data } = await api.post("/auth/login", {
        email: form.email,
        password: form.password,
      });
      setAuth(data.user, data.token);
      router.push("/");
    } catch (err: any) {
      const errors = err.response?.data?.errors;
      if (errors) {
        setErreur(Object.values(errors).flat().join(" "));
      } else {
        setErreur(err.response?.data?.message ?? "Une erreur est survenue.");
      }
    } finally {
      setChargement(false);
    }
  };

  const champs = [
    { key: "name", label: "NOM", type: "text", placeholder: "nom" },
    { key: "prenom", label: "PRÉNOM", type: "text", placeholder: "prenom" },
    { key: "email", label: "EMAIL", type: "email", placeholder: "nom@exemple.com" },
    { key: "password", label: "MOT DE PASSE", type: "password", placeholder: "••••••••" },
    { key: "password_confirmation", label: "CONFIRMER LE MOT DE PASSE", type: "password", placeholder: "••••••••" },
  ];

  return (
    <>
      <Navbar />
      <main
        style={{ backgroundColor: "var(--bg-secondary)" }}
        className="min-h-screen flex items-center justify-center px-4 py-16"
      >
        <div
          style={{
            backgroundColor: "var(--bg-card)",
            border: "0.5px solid var(--border)",
          }}
          className="w-full max-w-md rounded-xl p-8"
        >
          <h1 className="text-white font-black text-3xl tracking-wide text-center mb-2">
            INSCRIPTION
          </h1>
          <p
            style={{ color: "var(--text-muted)" }}
            className="text-xs tracking-widest text-center mb-8"
          >
            CRÉEZ VOTRE ESPACE MEMBRE
          </p>

          {erreur && (
            <div
              style={{
                backgroundColor: "#2a1020",
                border: "0.5px solid var(--accent)",
                color: "var(--accent)",
              }}
              className="rounded-lg px-4 py-3 text-sm mb-6"
            >
              {erreur}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {champs.map(({ key, label, type, placeholder }) => (
              <div key={key} className="flex flex-col gap-2">
                <label
                  style={{ color: "var(--text-secondary)" }}
                  className="text-xs tracking-widest"
                >
                  {label}
                </label>
                <input
                  type={type}
                  placeholder={placeholder}
                  value={form[key as keyof typeof form]}
                  onChange={(e) => {
                    setErreur("");
                    setForm({ ...form, [key]: e.target.value });
                  }}
                  required
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    border: "0.5px solid var(--border)",
                    color: "var(--text-primary)",
                  }}
                  className="rounded-lg px-4 py-3 text-sm outline-none focus:border-[var(--accent)] transition-colors"
                />
              </div>
            ))}

            <button
              type="submit"
              disabled={chargement}
              style={{ backgroundColor: "var(--accent)" }}
              className="w-full py-3 text-white text-xs tracking-widest font-semibold rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 mt-2"
            >
              {chargement ? "CRÉATION..." : "CRÉER MON COMPTE"}
            </button>
          </form>

          <div className="text-center mt-6">
            <p style={{ color: "var(--text-muted)" }} className="text-xs">
              DÉJÀ UN COMPTE ?{" "}
              <Link
                href="/connexion"
                style={{ color: "var(--accent)" }}
                className="hover:underline"
              >
                SE CONNECTER
              </Link>
            </p>
          </div>
        </div>
      </main>
    </>
  );
}