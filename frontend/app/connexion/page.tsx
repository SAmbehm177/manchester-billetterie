"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import api from "@/lib/axios";
import { useAuthStore } from "@/store/authStore";

export default function ConnexionPage() {
  const router = useRouter();
  const { setAuth } = useAuthStore();
  const [form, setForm] = useState({ email: "", password: "" });
  const [erreur, setErreur] = useState("");
  const [chargement, setChargement] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setChargement(true);

    try {
      const { data } = await api.post("/auth/login", form);
      setAuth(data.user, data.token);
      router.push(data.user.role === "admin" ? "/admin" : "/");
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
            CONNEXION
          </h1>
          <p
            style={{ color: "var(--text-muted)" }}
            className="text-xs tracking-widest text-center mb-8"
          >
            ACCÉDEZ À VOTRE ESPACE MEMBRE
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

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label
                style={{ color: "var(--text-secondary)" }}
                className="text-xs tracking-widest"
              >
                EMAIL
              </label>
              <input
                type="email"
                placeholder="nom@exemple.com"
                value={form.email}
                onChange={(e) => {
                  setErreur("");
                  setForm({ ...form, email: e.target.value });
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

            <div className="flex flex-col gap-2">
              <label
                style={{ color: "var(--text-secondary)" }}
                className="text-xs tracking-widest"
              >
                MOT DE PASSE
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => {
                  setErreur("");
                  setForm({ ...form, password: e.target.value });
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

            <button
              type="submit"
              disabled={chargement}
              style={{ backgroundColor: "var(--accent)" }}
              className="w-full py-3 text-white text-xs tracking-widest font-semibold rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {chargement ? "CONNEXION..." : "SE CONNECTER"}
            </button>
          </form>

          <div className="text-center mt-6">
            <p style={{ color: "var(--text-muted)" }} className="text-xs">
              PAS DE COMPTE ?{" "}
              <Link
                href="/inscription"
                style={{ color: "var(--accent)" }}
                className="hover:underline"
              >
                CRÉER UN PROFIL
              </Link>
            </p>
          </div>
        </div>
      </main>
    </>
  );
}