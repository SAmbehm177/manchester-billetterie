import Navbar from "@/components/Navbar";
import ReservationWidget from "@/components/ReservationWidget";
import { FootballMatch } from "@/types";
import { notFound } from "next/navigation";

async function getMatch(id: string): Promise<FootballMatch | null> {
  try {
    const res = await fetch(`${process.env.API_URL}/matchs/${id}`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data.data;
  } catch {
    return null;
  }
}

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

export default async function MatchDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const match = await getMatch(id);
  if (!match) notFound();

  return (
    <>
      <Navbar />
      <main style={{ backgroundColor: "var(--bg-secondary)" }} className="min-h-screen">

        {/* En-tête match */}
        <section
          style={{ backgroundColor: "var(--bg-primary)", borderBottom: "0.5px solid var(--border)" }}
          className="px-8 py-10"
        >
          <div className="max-w-5xl mx-auto">
            <p style={{ color: "var(--text-muted)" }} className="text-xs tracking-widest mb-4">
              MATCHS &rsaquo;{" "}
              <span style={{ color: "var(--accent)" }}>
                {match.equipe_domicile_label.toUpperCase()} VS{" "}
                {match.equipe_exterieure.toUpperCase()}
              </span>
            </p>

            <div className="flex justify-center mb-4">
              <span
                style={{ backgroundColor: "#38003c", color: "#fff" }}
                className="text-[10px] px-3 py-1 rounded tracking-widest"
              >
                {match.competition.toUpperCase()}
                {match.matchday && ` · JOURNÉE ${match.matchday}`}
              </span>
            </div>

            <div className="flex items-center justify-center gap-12 py-6">
              <div className="flex flex-col items-center gap-3">
                <div
                  style={{ backgroundColor: "#c8102e" }}
                  className="w-16 h-16 rounded-full flex items-center justify-center text-white font-semibold text-lg"
                >
                  {match.equipe_domicile === "manchester_united" ? "MU" : "MC"}
                </div>
                <div className="text-white font-semibold text-sm tracking-wide text-center">
                  {match.equipe_domicile_label.toUpperCase()}
                </div>
              </div>

              <div className="text-center">
                <p style={{ color: "var(--accent)" }} className="text-[10px] tracking-widest mb-1">
                  DOMICILE
                </p>
                <p className="text-white text-3xl font-black">VS</p>
              </div>

              <div className="flex flex-col items-center gap-3">
                <div
                  style={{ backgroundColor: "var(--bg-card)", border: "0.5px solid var(--border)" }}
                  className="w-16 h-16 rounded-full flex items-center justify-center text-white font-semibold text-lg"
                >
                  {match.equipe_exterieure.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 3)}
                </div>
                <div className="text-white font-semibold text-sm tracking-wide text-center">
                  {match.equipe_exterieure.toUpperCase()}
                </div>
              </div>
            </div>

            <div className="flex justify-center gap-8">
              <span style={{ color: "var(--text-secondary)" }} className="text-xs">
                {formatDate(match.joue_a)}
              </span>
              <span style={{ color: "var(--text-secondary)" }} className="text-xs">
                {formatHeure(match.joue_a)}
              </span>
              <span style={{ color: "var(--text-secondary)" }} className="text-xs">
                {match.stade}
              </span>
            </div>
          </div>
        </section>

        {/* Zones + Réservation — Client Component */}
        <ZonesSection match={match} />
      </main>
    </>
  );
}

// Import du composant client en bas du fichier
import ZonesSection from "@/components/ZonesSection";