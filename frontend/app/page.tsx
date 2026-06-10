import Link from "next/link";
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
export default async function HomePage() {
  const matchs = await getMatchs();

  return (
    <>
      <Navbar />

      {/* Hero */}
{/* Hero */}
<section
  className="relative min-h-[80vh] flex flex-col items-center justify-center text-center px-6 overflow-hidden"
  style={{
    backgroundImage: `linear-gradient(to bottom, rgba(13,17,23,0.3) 0%, rgba(13,17,23,0.7) 60%, rgba(13,17,23,1) 100%), url('https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=1600&q=80')`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  <div className="relative z-10 max-w-3xl">
    <p
      style={{ color: "var(--accent)" }}
      className="text-xs tracking-[4px] mb-4"
    >
      SAISON 2025/2026
    </p>
    <h1 className="text-white font-black text-6xl md:text-8xl leading-none mb-6 uppercase">
      Vivez
      <br />
      l'intensité
    </h1>
    <p style={{ color: "var(--text-secondary)" }} className="text-base mb-10 max-w-xl mx-auto">
      Réservez vos places officielles pour les plus grands matchs de
      Premier League à Manchester.
    </p>
    <div className="flex items-center justify-center gap-4">
      <Link
        href="/matchs"
        style={{ backgroundColor: "var(--accent)" }}
        className="px-8 py-3 text-white text-xs tracking-widest font-semibold rounded hover:opacity-90 transition-opacity"
      >
        VOIR LES MATCHS
      </Link>
      <Link
        href="/abonnements"
        style={{ border: "0.5px solid rgba(255,255,255,0.3)", color: "var(--text-primary)" }}
        className="px-8 py-3 text-xs tracking-widest rounded hover:border-white transition-colors"
      >
        ABONNEMENTS
      </Link>
    </div>
  </div>
</section>

      {/* Prochains matchs */}
      <section
        style={{ backgroundColor: "var(--bg-secondary)" }}
        className="px-8 py-16"
      >
        <div className="max-w-6xl mx-auto">
          <p style={{ color: "var(--accent)" }} className="text-xs tracking-widest mb-2">
            CALENDRIER
          </p>
          <h2 className="text-white font-black text-4xl uppercase mb-10">
            Prochains Matchs
          </h2>

          {matchs.length === 0 ? (
            <p style={{ color: "var(--text-muted)" }} className="text-sm">
              Aucun match à venir pour le moment.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {matchs.slice(0, 4).map((match) => (
                <MatchCard key={match.id} match={match} />
              ))}
            </div>
          )}

          {matchs.length > 4 && (
            <div className="text-center mt-10">
              <Link
                href="/matchs"
                style={{ border: "0.5px solid var(--border)", color: "var(--text-primary)" }}
                className="px-8 py-3 text-xs tracking-widest rounded hover:border-white transition-colors"
              >
                VOIR TOUS LES MATCHS
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Features */}
      <section
        style={{ backgroundColor: "var(--bg-primary)", borderTop: "0.5px solid var(--border)" }}
        className="px-8 py-16"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              titre: "Billetterie Officielle",
              texte: "Achetez vos places en toute sécurité directement auprès du club. Garantie d'authenticité à 100%.",
            },
            {
              titre: "Expérience Premium",
              texte: "Accès exclusif aux meilleures places du stade pour vivre le match intensément.",
            },
            {
              titre: "Support Dédié",
              texte: "Une équipe à votre écoute 7j/7 pour vous accompagner dans votre réservation.",
            },
          ].map((feature) => (
            <div
              key={feature.titre}
              style={{
                backgroundColor: "var(--bg-card)",
                border: "0.5px solid var(--border)",
              }}
              className="rounded-xl p-8"
            >
              <h3 className="text-white font-bold text-sm tracking-widest mb-4">
                {feature.titre.toUpperCase()}
              </h3>
              <p style={{ color: "var(--text-secondary)" }} className="text-sm leading-relaxed">
                {feature.texte}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{ backgroundColor: "#000", borderTop: "0.5px solid var(--border)" }}
        className="px-8 py-8 text-center"
      >
        <p style={{ color: "var(--text-muted)" }} className="text-xs">
          © 2025 Manchester Billetterie.
        </p>
      </footer>
    </>
  );
}