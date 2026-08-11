import Navbar from "@/components/Navbar";
import Link from "next/link";

const PLANS = [
  {
    key: "standard",
    label: "Standard",
    prix: 40000,
    avantages: [
      "Accès prioritaire à la billetterie",
      "10% de réduction en boutique",
      "Magazine digital",
    ],
    populaire: false,
  },
  {
    key: "premium",
    label: "Premium",
    prix: 75000,
    avantages: [
      "Accès prioritaire +",
      "20% de réduction en boutique",
      "Contenus exclusifs",
      "Visite stade offerte",
    ],
    populaire: true,
  },
  {
    key: "elite",
    label: "Elite",
    prix: 150000,
    avantages: [
      "Accès garanti",
      "30% de réduction en boutique",
      "Expérience jour de match",
      "Rencontres joueurs",
    ],
    populaire: false,
  },
];

export default function AbonnementsPage() {
  return (
    <>
      <Navbar />
      <main
        style={{ backgroundColor: "var(--bg-secondary)" }}
        className="min-h-screen px-8 py-16"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p
              style={{ color: "var(--accent)" }}
              className="text-xs tracking-widest mb-3"
            >
              MEMBRES
            </p>
            <h1 className="text-white font-black text-5xl uppercase mb-4">
              Abonnements
            </h1>
            <p
              style={{ color: "var(--text-secondary)" }}
              className="text-sm max-w-lg mx-auto"
            >
              Rejoignez la famille et bénéficiez d'avantages exclusifs tout au
              long de la saison.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PLANS.map((plan) => (
              <div
                key={plan.key}
                style={{
                  backgroundColor: "var(--bg-card)",
                  border: `0.5px solid ${plan.populaire ? "var(--accent)" : "var(--border)"}`,
                  position: "relative",
                }}
                className="rounded-xl p-7 flex flex-col"
              >
                {plan.populaire && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span
                      style={{ backgroundColor: "var(--accent)" }}
                      className="text-white text-[10px] tracking-widest px-3 py-1 rounded-full"
                    >
                      PLUS POPULAIRE
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <h2 className="text-white font-bold text-sm tracking-widest mb-3">
                    {plan.label.toUpperCase()}
                  </h2>
                  <div className="flex items-baseline gap-1">
                    <span className="text-white font-black text-4xl">
                      £{plan.prix.toLocaleString("fr-FR")}
                    </span>
                    <span
                      style={{ color: "var(--text-muted)" }}
                      className="text-sm"
                    >
                      /an
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-3 flex-1 mb-8">
                  {plan.avantages.map((avantage) => (
                    <div key={avantage} className="flex items-start gap-3">
                      <span
                        style={{ color: "var(--accent)" }}
                        className="text-xs mt-0.5"
                      >
                        ✓
                      </span>
                      <span
                        style={{ color: "var(--text-secondary)" }}
                        className="text-sm"
                      >
                        {avantage}
                      </span>
                    </div>
                  ))}
                </div>

                <Link
                  href={`/abonnements/paiement?plan=${plan.key}`}
                  style={{
                    backgroundColor: plan.populaire ? "var(--accent)" : "transparent",
                    border: plan.populaire ? "none" : "0.5px solid var(--border)",
                    color: "var(--text-primary)",
                  }}
                  className="w-full py-3 text-xs tracking-widest font-semibold rounded-lg text-center hover:opacity-90 transition-opacity"
                >
                  CHOISIR
                </Link>
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}