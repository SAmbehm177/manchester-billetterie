"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";
import api from "@/lib/axios";
import { Ticket } from "@/types";

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatHeure(iso: string): string {
  return new Date(iso).toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function MesTicketsPage() {
  const { user } = useAuthStore();
  const router = useRouter();
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [chargement, setChargement] = useState(true);
  const [onglet, setOnglet] = useState<"a_venir" | "passes">("a_venir");

  useEffect(() => {
    if (!user) {
      router.push("/connexion");
      return;
    }
    fetchTickets();
  }, [user]);

  const fetchTickets = async () => {
    try {
      const { data } = await api.get("/tickets");
      setTickets(data.data ?? []);
    } catch {
      setTickets([]);
    } finally {
      setChargement(false);
    }
  };

  const handleAnnuler = async (id: number) => {
    if (!confirm("Confirmer l'annulation de ce ticket ?")) return;
    try {
      await api.delete(`/tickets/${id}`);
      fetchTickets();
    } catch (err: any) {
      alert(err.response?.data?.message ?? "Impossible d'annuler ce ticket.");
    }
  };

  const maintenant = new Date();
  const ticketsAVenir = tickets.filter(
    (t) => t.status === "confirme" && new Date(t.match.joue_a) > maintenant
  );
  const ticketsPasses = tickets.filter(
    (t) => t.status === "annule" || new Date(t.match.joue_a) <= maintenant
  );

  const ticketsAffiches = onglet === "a_venir" ? ticketsAVenir : ticketsPasses;

  const totalDepense = ticketsAVenir.reduce((acc, t) => acc + t.total_prix, 0);

  return (
    <>
      <Navbar />
      <main
        style={{ backgroundColor: "var(--bg-secondary)" }}
        className="min-h-screen px-8 py-12"
      >
        <div className="max-w-4xl mx-auto">

          {/* En-tête */}
          <div className="flex items-start justify-between mb-8">
            <div>
              <p style={{ color: "var(--accent)" }} className="text-xs tracking-widest mb-1">
                ESPACE MEMBRE
              </p>
              <h1 className="text-white font-black text-4xl uppercase">
                Mes Tickets
              </h1>
            </div>
            <div
              style={{
                backgroundColor: "var(--bg-card)",
                border: "0.5px solid var(--border)",
              }}
              className="flex items-center gap-3 rounded-xl px-4 py-3"
            >
              <div
                style={{ backgroundColor: "var(--accent)" }}
                className="w-9 h-9 rounded-full flex items-center justify-center text-white font-semibold text-sm"
              >
                {user?.name?.[0]}{user?.prenom?.[0]}
              </div>
              <div>
                <div className="text-white text-sm font-semibold">
                  {user?.prenom} {user?.name}
                </div>
                <div style={{ color: "var(--text-muted)" }} className="text-xs">
                  {user?.email}
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            {[
              { label: "TICKETS ACHETÉS", valeur: tickets.filter(t => t.status === "confirme").length },
              { label: "MATCHS À VENIR", valeur: ticketsAVenir.length },
              { label: "TOTAL DÉPENSÉ", valeur: `£${totalDepense}` },
            ].map(({ label, valeur }) => (
              <div
                key={label}
                style={{
                  backgroundColor: "var(--bg-card)",
                  border: "0.5px solid var(--border)",
                }}
                className="rounded-xl px-5 py-4"
              >
                <div style={{ color: "var(--text-muted)" }} className="text-[10px] tracking-widest mb-2">
                  {label}
                </div>
                <div className="text-white text-2xl font-black">{valeur}</div>
              </div>
            ))}
          </div>

          {/* Onglets */}
          <div
            style={{ borderBottom: "0.5px solid var(--border)" }}
            className="flex gap-0 mb-6"
          >
            {[
              { key: "a_venir", label: `À VENIR (${ticketsAVenir.length})` },
              { key: "passes", label: `PASSÉS (${ticketsPasses.length})` },
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setOnglet(key as typeof onglet)}
                style={{
                  color: onglet === key ? "var(--accent)" : "var(--text-muted)",
                  borderBottom: onglet === key ? "2px solid var(--accent)" : "2px solid transparent",
                }}
                className="px-5 py-3 text-xs tracking-widest transition-colors"
              >
                {label}
              </button>
            ))}
          </div>

          {/* Liste */}
          {chargement ? (
            <div style={{ color: "var(--text-muted)" }} className="text-sm text-center py-12">
              Chargement...
            </div>
          ) : ticketsAffiches.length === 0 ? (
            <div style={{ color: "var(--text-muted)" }} className="text-sm text-center py-12">
              Aucun ticket dans cette catégorie.
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {ticketsAffiches.map((ticket) => (
                <div
                  key={ticket.id}
                  style={{
                    backgroundColor: "var(--bg-card)",
                    border: "0.5px solid var(--border)",
                    borderLeft: onglet === "a_venir"
                      ? "4px solid var(--accent)"
                      : "4px solid var(--border)",
                  }}
                  className="rounded-xl flex items-center gap-4 px-5 py-4"
                >
                  <div className="flex-1">
                    <div className="text-white font-semibold text-sm mb-1">
                      {ticket.match.equipe_domicile_label} vs{" "}
                      {ticket.match.equipe_exterieure}
                    </div>
                    <div className="flex gap-4">
                      <span style={{ color: "var(--text-muted)" }} className="text-xs">
                        {formatDate(ticket.match.joue_a)}
                      </span>
                      <span style={{ color: "var(--text-muted)" }} className="text-xs">
                        {formatHeure(ticket.match.joue_a)}
                      </span>
                      <span style={{ color: "var(--text-muted)" }} className="text-xs">
                        {ticket.match.stade}
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <div style={{ color: "var(--text-muted)" }} className="text-[10px] tracking-widest mb-1">
                      {ticket.zone_label}
                    </div>
                    <div className="text-white text-xs mb-1">
                      × {ticket.quantite} place(s)
                    </div>
                    <div style={{ color: "var(--accent)" }} className="text-lg font-black">
                      £{ticket.total_prix}
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2 ml-4">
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
                    {ticket.status === "confirme" &&
                      new Date(ticket.match.joue_a) > maintenant && (
                        <button
                          onClick={() => handleAnnuler(ticket.id)}
                          style={{ color: "var(--accent)" }}
                          className="text-[10px] tracking-widest hover:underline"
                        >
                          ANNULER
                        </button>
                      )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}