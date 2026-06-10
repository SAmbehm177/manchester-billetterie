"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { useAuthStore } from "@/store/authStore";
import api from "@/lib/axios";

export default function AdminReservationsPage() {
  const { user } = useAuthStore();
  const router = useRouter();
  const [tickets, setTickets] = useState<any[]>([]);
  const [chargement, setChargement] = useState(true);

  useEffect(() => {
    if (!user || user.role !== "admin") { router.push("/"); return; }
    fetchTickets();
  }, [user]);

  const fetchTickets = async () => {
    try {
      const { data } = await api.get("/admin/reservations");
      setTickets(data.data ?? []);
    } finally {
      setChargement(false);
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
          <h1 className="text-white font-black text-3xl uppercase mb-8">
            Réservations
          </h1>

          {chargement ? (
            <p style={{ color: "var(--text-muted)" }} className="text-sm">
              Chargement...
            </p>
          ) : tickets.length === 0 ? (
            <p style={{ color: "var(--text-muted)" }} className="text-sm">
              Aucune réservation.
            </p>
          ) : (
            <div
              style={{ backgroundColor: "var(--bg-card)", border: "0.5px solid var(--border)" }}
              className="rounded-xl overflow-hidden"
            >
              <table className="w-full">
                <thead>
                  <tr style={{ borderBottom: "0.5px solid var(--border)" }}>
                    {["RÉFÉRENCE", "MEMBRE", "MATCH", "ZONE", "QTÉ", "TOTAL", "STATUT"].map((h) => (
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
                  {tickets.map((ticket) => (
                    <tr
                      key={ticket.id}
                      style={{ borderBottom: "0.5px solid var(--border)" }}
                      className="hover:bg-[var(--bg-secondary)] transition-colors"
                    >
                      <td className="px-5 py-4">
                        <span
                          style={{ color: "var(--accent)" }}
                          className="text-xs font-mono"
                        >
                          {ticket.reference}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="text-white text-xs font-semibold">
                          {ticket.user?.prenom} {ticket.user?.name}
                        </div>
                        <div style={{ color: "var(--text-muted)" }} className="text-[10px]">
                          {ticket.user?.email}
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="text-white text-xs">
                          {ticket.match?.equipe_domicile_label} vs{" "}
                          {ticket.match?.equipe_exterieure}
                        </div>
                        <div style={{ color: "var(--text-muted)" }} className="text-[10px]">
                          {ticket.match?.joue_a
                            ? new Date(ticket.match.joue_a).toLocaleDateString("fr-FR")
                            : ""}
                        </div>
                      </td>
                      <td style={{ color: "var(--text-secondary)" }} className="px-5 py-4 text-xs">
                        {ticket.zone_label}
                      </td>
                      <td style={{ color: "var(--text-secondary)" }} className="px-5 py-4 text-xs">
                        {ticket.quantite}
                      </td>
                      <td style={{ color: "var(--accent)" }} className="px-5 py-4 text-xs font-black">
                        £{ticket.total_prix}
                      </td>
                      <td className="px-5 py-4">
                        <span
                          style={{
                            backgroundColor: ticket.status === "confirme" ? "#0f2a1a" : "#1a1a1a",
                            color: ticket.status === "confirme" ? "#4ade80" : "var(--text-muted)",
                            border: `0.5px solid ${ticket.status === "confirme" ? "#1a4a2a" : "var(--border)"}`,
                          }}
                          className="text-[10px] tracking-widest px-2 py-1 rounded"
                        >
                          {ticket.status === "confirme" ? "CONFIRMÉ" : "ANNULÉ"}
                        </span>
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