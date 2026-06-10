"use client";

import { useState } from "react";
import ReservationWidget from "@/components/ReservationWidget";
import { FootballMatch } from "@/types";

type ZoneKey = "Nord" | "Sud" | "Est" | "Ouest";

const ZONES: { key: ZoneKey; label: string; dispKey: keyof FootballMatch["disponibilites"] }[] = [
  { key: "Nord", label: "Tribune Nord", dispKey: "nord" },
  { key: "Sud", label: "Tribune Sud", dispKey: "sud" },
  { key: "Est", label: "Tribune Est", dispKey: "est" },
  { key: "Ouest", label: "Tribune Ouest", dispKey: "ouest" },
];

interface Props {
  match: FootballMatch;
}

export default function ZonesSection({ match }: Props) {
  const [zoneActive, setZoneActive] = useState<ZoneKey>("Nord");

  return (
    <section className="px-8 py-10">
      <div className="max-w-5xl mx-auto flex gap-8">

        {/* Colonne gauche */}
        <div className="flex-1">
          <h2 className="text-white font-bold text-sm tracking-widest mb-6">
            PLAN DU STADE — CHOISIR UNE ZONE
          </h2>

          {/* Plan SVG */}
          <div
            style={{
              backgroundColor: "var(--bg-card)",
              border: "0.5px solid var(--border)",
            }}
            className="rounded-xl p-4 mb-6"
          >
            <svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg" className="w-full">
              {/* Pelouse */}
              <rect x="100" y="40" width="200" height="120" rx="6" fill="#1a3a1a" stroke="#2a5a2a" strokeWidth="1"/>
              <ellipse cx="200" cy="100" rx="50" ry="35" fill="#1f4a1f" stroke="#2a6a2a" strokeWidth="1"/>
              <rect x="130" y="75" width="140" height="50" rx="2" fill="#2a5a2a"/>
              <line x1="200" y1="40" x2="200" y2="160" stroke="#2a5a2a" strokeWidth="0.5"/>

              {/* Tribune Nord — cliquable */}
              <rect
                x="20" y="50" width="70" height="100" rx="4"
                fill={zoneActive === "Nord" ? "#e8365d22" : "#1a2035"}
                stroke={zoneActive === "Nord" ? "#e8365d" : "#2a3050"}
                strokeWidth={zoneActive === "Nord" ? "2" : "1"}
                className="cursor-pointer"
                onClick={() => setZoneActive("Nord")}
              />
              <text x="55" y="96" textAnchor="middle" fontSize="8" fill={zoneActive === "Nord" ? "#e8365d" : "#555"} fontFamily="sans-serif" className="cursor-pointer pointer-events-none">TRIBUNE</text>
              <text x="55" y="107" textAnchor="middle" fontSize="8" fill={zoneActive === "Nord" ? "#e8365d" : "#555"} fontFamily="sans-serif" className="cursor-pointer pointer-events-none">NORD</text>

              {/* Tribune Sud — cliquable */}
              <rect
                x="310" y="50" width="70" height="100" rx="4"
                fill={zoneActive === "Sud" ? "#e8365d22" : "#1a2035"}
                stroke={zoneActive === "Sud" ? "#e8365d" : "#2a3050"}
                strokeWidth={zoneActive === "Sud" ? "2" : "1"}
                className="cursor-pointer"
                onClick={() => setZoneActive("Sud")}
              />
              <text x="345" y="96" textAnchor="middle" fontSize="8" fill={zoneActive === "Sud" ? "#e8365d" : "#555"} fontFamily="sans-serif" className="cursor-pointer pointer-events-none">TRIBUNE</text>
              <text x="345" y="107" textAnchor="middle" fontSize="8" fill={zoneActive === "Sud" ? "#e8365d" : "#555"} fontFamily="sans-serif" className="cursor-pointer pointer-events-none">SUD</text>

              {/* Tribune Est — cliquable */}
              <rect
                x="110" y="5" width="180" height="28" rx="4"
                fill={zoneActive === "Est" ? "#e8365d22" : "#1a2035"}
                stroke={zoneActive === "Est" ? "#e8365d" : "#2a3050"}
                strokeWidth={zoneActive === "Est" ? "2" : "1"}
                className="cursor-pointer"
                onClick={() => setZoneActive("Est")}
              />
              <text x="200" y="22" textAnchor="middle" fontSize="8" fill={zoneActive === "Est" ? "#e8365d" : "#555"} fontFamily="sans-serif" className="cursor-pointer pointer-events-none">TRIBUNE EST</text>

              {/* Tribune Ouest — cliquable */}
              <rect
                x="110" y="167" width="180" height="28" rx="4"
                fill={zoneActive === "Ouest" ? "#e8365d22" : "#1a2035"}
                stroke={zoneActive === "Ouest" ? "#e8365d" : "#2a3050"}
                strokeWidth={zoneActive === "Ouest" ? "2" : "1"}
                className="cursor-pointer"
                onClick={() => setZoneActive("Ouest")}
              />
              <text x="200" y="184" textAnchor="middle" fontSize="8" fill={zoneActive === "Ouest" ? "#e8365d" : "#555"} fontFamily="sans-serif" className="cursor-pointer pointer-events-none">TRIBUNE OUEST</text>
            </svg>
          </div>

          {/* Cartes zones */}
          <div className="grid grid-cols-2 gap-4">
            {ZONES.map(({ key, label, dispKey }) => {
              const zone = match.disponibilites[dispKey];
              const complet = zone.disponibles === 0;
              const actif = zoneActive === key;

              return (
                <div
                  key={key}
                  onClick={() => !complet && setZoneActive(key)}
                  style={{
                    backgroundColor: "var(--bg-card)",
                    border: `0.5px solid ${actif ? "var(--accent)" : complet ? "var(--text-muted)" : "var(--border)"}`,
                    opacity: complet ? 0.5 : 1,
                    cursor: complet ? "not-allowed" : "pointer",
                  }}
                  className="rounded-xl p-5 transition-all hover:border-[var(--accent)]"
                >
                  <div className="text-white font-semibold text-sm mb-1">{label}</div>
                  <div style={{ color: "var(--accent)" }} className="text-2xl font-black mb-2">
                    £{zone.prix}
                  </div>
                  <div
                    style={{ color: zone.disponibles < 50 ? "var(--accent)" : "var(--text-muted)" }}
                    className="text-xs"
                  >
                    {complet ? "Complet" : `${zone.disponibles} place(s) restante(s)`}
                  </div>
                  <div style={{ backgroundColor: "var(--border)" }} className="h-1 rounded mt-3 overflow-hidden">
                    <div
                      style={{
                        width: `${(zone.vendus / zone.capacite) * 100}%`,
                        backgroundColor: zone.disponibles < 50 ? "var(--accent)" : "#4ade80",
                      }}
                      className="h-full rounded transition-all"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Widget réservation */}
        <div className="w-72 flex-shrink-0">
          <ReservationWidget match={match} zoneInitiale={zoneActive} onZoneChange={setZoneActive} />
        </div>
      </div>
    </section>
  );
}