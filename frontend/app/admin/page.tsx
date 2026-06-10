"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { useAuthStore } from "@/store/authStore";
import api from "@/lib/axios";

export default function AdminMatchsPage() {
  const { user } = useAuthStore();
  const router = useRouter();
  const [matchs, setMatchs] = useState<any[]>([]);
  const [chargement, setChargement] = useState(true);

  useEffect(() => {
    if (!user || user.role !== "admin") { router.push("/"); return; }
    fetchMatchs();
  }, [user]);

  const fetchMatchs = async () => {
    try {
      const { data } = await api.get("/admin/matchs");
      setMatchs(data.data ?? []);
    } finally {
      setChargement(false);
    }
  };

  const handleSupprimer = async (id: number) => {
    if (!confirm("Supprimer ce match ?")) return;
    try {
      await api.delete(`/admin/matchs/${id}`);
      fetchMatchs();
    } catch (err: any) {
      alert(err.response?.data?.message ?? "Impossible de supprimer ce match.");
    }
  };

  return (
    <>
      <Navbar />
      <div style={{ backgroundColor: "var(--bg-secondary)" }} className="min-h-screen flex">
        <aside
          style={{ backgroundColor: "var(--bg-primary)", borderRight: "0.5px solid var(--border)" }}
          className="w-48 flex-shrink-0 py-6"
        >
          <div className="px-4 mb-6">
            <span
              style={{ backgroundColor: "#e8365d22", color: "var(--accent)" }}
              className="text-[10px] tracking-widest px-2 py-1 rounded"
            >
              ADMINISTRATEUR
            </span>
          </div>
          <nav className="flex flex-col gap-1 px-2">
            {[
              { href: "/admin", label: "Dashboard" },
              { href: "/admin/matchs", label: "Matchs" },
              { href: "/admin/reservations", label: "Réservations" },
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                style={{ color: "var(--text-secondary)" }}
                className="px-3 py-2 rounded text-xs tracking-widest hover:bg-[var(--bg-card)] hover:text-white transition-all"
              >
                {label}
              </Link>
            ))}
          </nav>
        </aside>

        <main className="flex-1 px-8 py-8">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-white font-black text-3xl uppercase">Matchs</h1>
            <Link
              href="/admin/matchs/creer"
              style={{ backgroundColor: "var(--accent)" }}
              className="px-5 py-2.5 text-white text-xs tracking-widest font-semibold rounded-lg hover:opacity-90 transition-opacity"
            >
              + AJOUTER UN MATCH
            </Link>
          </div>

          {chargement ? (
            <p style={{ color: "var(--text-muted)" }} className="text-sm">Chargement...</p>
          ) : (
            <div
              style={{ backgroundColor: "var(--bg-card)", border: "0.5px solid var(--border)" }}
              className="rounded-xl overflow-hidden"
            >
              <table className="w-full">
                <thead>
                  <tr style={{ borderBottom: "0.5px solid var(--border)" }}>
                    {["MATCH", "DATE", "STADE", "STATUT", "ACTIONS"].map((h) => (
                      <th
                        key={h}
                        style={{ color: "var(--text-muted)" }}
                        className="text-left text-[10px] tracking-widest px-5 py-3 font-medium"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {matchs.map((match) => (
                    <tr
                      key={match.id}
                      style={{ borderBottom: "0.5px solid var(--border)" }}
                      className="hover:bg-[var(--bg-secondary)] transition-colors"
                    >
                      <td className="px-5 py-4">
                        <div className="text-white text-xs font-semibold">
                          {match.equipe_domicile_label} vs {match.equipe_exterieure}
                        </div>
                        <div style={{ color: "var(--text-muted)" }} className="text-[10px]">
                          {match.competition}{match.matchday && ` · J${match.matchday}`}
                        </div>
                      </td>
                      <td style={{ color: "var(--text-secondary)" }} className="px-5 py-4 text-xs">
                        {new Date(match.joue_a).toLocaleDateString("fr-FR")}
                      </td>
                      <td style={{ color: "var(--text-secondary)" }} className="px-5 py-4 text-xs">
                        {match.stade}
                      </td>
                      <td className="px-5 py-4">
                        <span
                          style={{
                            backgroundColor: match.status === "programme" ? "#e8365d22" : "#1a2035",
                            color: match.status === "programme" ? "var(--accent)" : "var(--text-muted)",
                            border: `0.5px solid ${match.status === "programme" ? "var(--accent)" : "var(--border)"}`,
                          }}
                          className="text-[10px] tracking-widest px-2 py-1 rounded"
                        >
                          {match.status.toUpperCase()}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex gap-2">
                          <Link
                            href={`/admin/matchs/${match.id}/editer`}
                            style={{ border: "0.5px solid var(--border)", color: "var(--text-secondary)" }}
                            className="px-2 py-1 rounded text-[10px] tracking-widest hover:border-white hover:text-white transition-all"
                          >
                            ÉDITER
                          </Link>
                          <button
                            onClick={() => handleSupprimer(match.id)}
                            style={{ border: "0.5px solid var(--border)", color: "var(--text-muted)" }}
                            className="px-2 py-1 rounded text-[10px] tracking-widest hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all"
                          >
                            SUPPR.
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </main>
      </div>
    </>
  );
}