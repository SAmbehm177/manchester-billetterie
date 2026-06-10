"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FootballMatch } from "@/types";
import { useAuthStore } from "@/store/authStore";
import api from "@/lib/axios";

const ZONES = [
  { key: "Nord", label: "Tribune Nord" },
  { key: "Sud", label: "Tribune Sud" },
  { key: "Est", label: "Tribune Est" },
  { key: "Ouest", label: "Tribune Ouest" },
] as const;

type ZoneKey = "Nord" | "Sud" | "Est" | "Ouest";

interface Props {
  match: FootballMatch;
  zoneInitiale?: ZoneKey;
  onZoneChange?: (zone: ZoneKey) => void;
}

export default function ReservationWidget({ match, zoneInitiale = "Nord", onZoneChange }: Props) {
  const router = useRouter();
  const { user } = useAuthStore();
  const [zone, setZone] = useState<ZoneKey>(zoneInitiale);
  const [quantite, setQuantite] = useState(1);
  const [chargement, setChargement] = useState(false);
  const [erreur, setErreur] = useState("");

  useEffect(() => {
    setZone(zoneInitiale);
  }, [zoneInitiale]);

  const handleZoneChange = (nouvelleZone: ZoneKey) => {
    setZone(nouvelleZone);
    onZoneChange?.(nouvelleZone);
  };

  const zoneData = match.disponibilites[zone.toLowerCase() as keyof typeof match.disponibilites];
  const total = zoneData.prix * quantite;

  const handleReserver = async () => {
    if (!user) {
      router.push("/connexion");
      return;
    }
    setErreur("");
    setChargement(true);
    try {
      await api.post("/tickets", {
        football_match_id: match.id,
        zone,
        quantite,
      });
      router.push("/compte/tickets");
    } catch (err: any) {
      setErreur(err.response?.data?.message ?? "Une erreur est survenue.");
    } finally {
      setChargement(false);
    }
  };

  return (
    <div
      style={{ backgroundColor: "var(--bg-card)", border: "0.5px solid var(--border)" }}
      className="rounded-xl p-6 sticky top-20"
    >
      <h3 className="text-white font-bold text-sm tracking-widest mb-5">
        RÉSERVER VOS PLACES
      </h3>

      <div className="mb-4">
        <label style={{ color: "var(--text-secondary)" }} className="text-xs tracking-widest block mb-2">
          ZONE SÉLECTIONNÉE
        </label>
        <div style={{ color: "var(--accent)" }} className="text-sm font-semibold mb-3">
          {ZONES.find((z) => z.key === zone)?.label} · £{zoneData.prix}/place
        </div>
        <select
          value={zone}
          onChange={(e) => handleZoneChange(e.target.value as ZoneKey)}
          style={{
            backgroundColor: "var(--bg-secondary)",
            border: "0.5px solid var(--border)",
            color: "var(--text-primary)",
          }}
          className="w-full rounded-lg px-3 py-2.5 text-sm outline-none"
        >
          {ZONES.map(({ key, label }) => {
            const d = match.disponibilites[key.toLowerCase() as keyof typeof match.disponibilites];
            return (
              <option key={key} value={key} disabled={d.disponibles === 0}>
                {label} — £{d.prix} ({d.disponibles} places)
              </option>
            );
          })}
        </select>
      </div>

      <div className="mb-5">
        <label style={{ color: "var(--text-secondary)" }} className="text-xs tracking-widest block mb-2">
          NOMBRE DE PLACES
        </label>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setQuantite(Math.max(1, quantite - 1))}
            style={{ border: "0.5px solid var(--border)" }}
            className="w-8 h-8 rounded-full text-white flex items-center justify-center hover:border-white transition-colors"
          >
            −
          </button>
          <span className="text-white font-semibold text-lg w-6 text-center">{quantite}</span>
          <button
            onClick={() => setQuantite(Math.min(8, quantite + 1))}
            style={{ border: "0.5px solid var(--border)" }}
            className="w-8 h-8 rounded-full text-white flex items-center justify-center hover:border-white transition-colors"
          >
            +
          </button>
        </div>
      </div>

      <div style={{ borderTop: "0.5px solid var(--border)" }} className="pt-4 mb-5">
        <div className="flex justify-between mb-2">
          <span style={{ color: "var(--text-secondary)" }} className="text-xs">
            {quantite} × {ZONES.find((z) => z.key === zone)?.label}
          </span>
          <span style={{ color: "var(--text-secondary)" }} className="text-xs">£{total}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-white font-semibold text-sm">TOTAL</span>
          <span style={{ color: "var(--accent)" }} className="text-2xl font-black">£{total}</span>
        </div>
      </div>

      {erreur && (
        <div style={{ color: "var(--accent)" }} className="text-xs mb-4 text-center">
          {erreur}
        </div>
      )}

      <button
        onClick={handleReserver}
        disabled={chargement || zoneData.disponibles === 0}
        style={{ backgroundColor: "var(--accent)" }}
        className="w-full py-3 text-white text-xs tracking-widest font-semibold rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
      >
        {chargement ? "RÉSERVATION..." : "AJOUTER AU PANIER"}
      </button>

      <p style={{ color: "var(--text-muted)" }} className="text-[10px] text-center mt-3">
        Paiement sécurisé · Billet officiel
      </p>
    </div>
  );
}