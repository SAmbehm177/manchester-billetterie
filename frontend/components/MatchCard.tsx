import Link from "next/link";
import { FootballMatch } from "@/types";

interface Props {
  match: FootballMatch;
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

function prixMinimal(match: FootballMatch): number {
  const { nord, sud, est, ouest } = match.disponibilites;
  return Math.min(nord.prix, sud.prix, est.prix, ouest.prix);
}

export default function MatchCard({ match }: Props) {
  const adversaireInitiales = match.equipe_exterieure
    .split(" ")
    .map((m) => m[0])
    .join("")
    .toUpperCase()
    .slice(0, 3);

  const domicileInitiales =
    match.equipe_domicile === "manchester_united" ? "MU" : "MC";

  return (
    <div
      style={{
        backgroundColor: "var(--bg-card)",
        border: "0.5px solid var(--border)",
      }}
      className="rounded-xl p-5 flex flex-col gap-4 hover:border-[var(--accent)] transition-colors"
    >
      <div
        style={{ color: "var(--text-muted)" }}
        className="text-[10px] tracking-widest text-center"
      >
        {match.competition.toUpperCase()}
        {match.matchday && ` · J${match.matchday}`}
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-col items-center gap-2 flex-1">
          <div
            style={{ backgroundColor: "#c8102e" }}
            className="w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold text-sm"
          >
            {domicileInitiales}
          </div>
          <div className="text-white text-xs font-semibold text-center leading-tight">
            {match.equipe_domicile_label.toUpperCase()}
          </div>
        </div>

        <div style={{ color: "var(--text-secondary)" }} className="text-lg font-semibold">
          VS
        </div>

        <div className="flex flex-col items-center gap-2 flex-1">
          <div
            style={{ backgroundColor: "var(--bg-secondary)", border: "0.5px solid var(--border)" }}
            className="w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold text-sm"
          >
            {adversaireInitiales}
          </div>
          <div className="text-white text-xs font-semibold text-center leading-tight">
            {match.equipe_exterieure.toUpperCase()}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <div style={{ color: "var(--text-secondary)" }} className="text-xs text-center">
          {formatDate(match.joue_a)}
        </div>
        <div style={{ color: "var(--text-secondary)" }} className="text-xs text-center">
          {formatHeure(match.joue_a)} · {match.stade}
        </div>
      </div>

      <div className="flex items-center justify-between mt-auto">
        <div>
          <div style={{ color: "var(--text-muted)" }} className="text-[10px] tracking-widest">
            A PARTIR DE
          </div>
          <div style={{ color: "var(--accent)" }} className="text-lg font-semibold">
            £{prixMinimal(match)}
          </div>
        </div>
        <Link
          href={`/matchs/${match.id}`}
          style={{ border: "0.5px solid var(--text-muted)", color: "var(--text-primary)" }}
          className="px-4 py-2 text-xs tracking-widest rounded hover:border-white hover:bg-white hover:text-black transition-all"
        >
          RÉSERVER
        </Link>
      </div>
    </div>
  );
}