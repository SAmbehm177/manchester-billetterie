import Navbar from "@/components/Navbar";
import MatchCard from "@/components/MatchCard";
import { FootballMatch } from "@/types";

async function getMatchs(): Promise<FootballMatch[]> {
  try {
    const res = await fetch(
      `${process.env.API_URL}/matchs`,
      { cache: "no-store" }
    );
    const data = await res.json();
    return data.data ?? [];
  } catch {
    return [];
  }
}

export default async function MatchsPage() {
  const matchs = await getMatchs();

  return (
    <>
      <Navbar />
      <main
        style={{ backgroundColor: "var(--bg-secondary)" }}
        className="min-h-screen px-8 py-12"
      >
        <div className="max-w-6xl mx-auto">
          <p style={{ color: "var(--accent)" }} className="text-xs tracking-widest mb-2">
            CALENDRIER
          </p>
          <h1 className="text-white font-black text-5xl uppercase mb-10">
            Prochains Matchs
          </h1>

          {matchs.length === 0 ? (
            <p style={{ color: "var(--text-muted)" }} className="text-sm">
              Aucun match à venir pour le moment.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {matchs.map((match) => (
                <MatchCard key={match.id} match={match} />
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}