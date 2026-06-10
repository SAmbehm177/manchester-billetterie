"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/axios";

interface MatchFormData {
  equipe_domicile: string;
  equipe_exterieure: string;
  joue_a: string;
  stade: string;
  competition: string;
  matchday: string;
  prix_nord: string;
  prix_sud: string;
  prix_est: string;
  prix_ouest: string;
  capacite_nord: string;
  capacite_sud: string;
  capacite_est: string;
  capacite_ouest: string;
}

const VALEURS_PAR_DEFAUT: MatchFormData = {
  equipe_domicile: "Manchester United",
  equipe_exterieure: "",
  joue_a: "",
  stade: "Old Trafford",
  competition: "Premier League",
  matchday: "",
  prix_nord: "85",
  prix_sud: "75",
  prix_est: "90",
  prix_ouest: "120",
  capacite_nord: "1000",
  capacite_sud: "1000",
  capacite_est: "800",
  capacite_ouest: "600",
};

interface Props {
  matchInitial?: any;
}

export default function MatchForm({ matchInitial }: Props) {
  const router = useRouter();
  const [form, setForm] = useState<MatchFormData>(
    matchInitial
      ? {
          equipe_domicile: matchInitial.equipe_domicile,
          equipe_exterieure: matchInitial.equipe_exterieure,
          joue_a: new Date(matchInitial.joue_a).toISOString().slice(0, 16),
          stade: matchInitial.stade,
          competition: matchInitial.competition,
          matchday: matchInitial.matchday?.toString() ?? "",
          prix_nord: matchInitial.disponibilites.nord.prix.toString(),
          prix_sud: matchInitial.disponibilites.sud.prix.toString(),
          prix_est: matchInitial.disponibilites.est.prix.toString(),
          prix_ouest: matchInitial.disponibilites.ouest.prix.toString(),
          capacite_nord: matchInitial.disponibilites.nord.capacite.toString(),
          capacite_sud: matchInitial.disponibilites.sud.capacite.toString(),
          capacite_est: matchInitial.disponibilites.est.capacite.toString(),
          capacite_ouest: matchInitial.disponibilites.ouest.capacite.toString(),
        }
      : VALEURS_PAR_DEFAUT
  );
  const [erreur, setErreur] = useState("");
  const [chargement, setChargement] = useState(false);

  const set = (key: keyof MatchFormData, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErreur("");
    setChargement(true);

    const payload = {
      ...form,
      matchday: form.matchday ? parseInt(form.matchday) : null,
      prix_nord: parseInt(form.prix_nord),
      prix_sud: parseInt(form.prix_sud),
      prix_est: parseInt(form.prix_est),
      prix_ouest: parseInt(form.prix_ouest),
      capacite_nord: parseInt(form.capacite_nord),
      capacite_sud: parseInt(form.capacite_sud),
      capacite_est: parseInt(form.capacite_est),
      capacite_ouest: parseInt(form.capacite_ouest),
    };

    try {
      if (matchInitial) {
        await api.put(`/admin/matchs/${matchInitial.id}`, payload);
      } else {
        await api.post("/admin/matchs", payload);
      }
      router.push("/admin/matchs");
    } catch (err: any) {
      const errors = err.response?.data?.errors;
      if (errors) {
        setErreur(Object.values(errors).flat().join(" "));
      } else {
        setErreur(err.response?.data?.message ?? "Une erreur est survenue.");
      }
    } finally {
      setChargement(false);
    }
  };

  const inputStyle = {
    backgroundColor: "var(--bg-secondary)",
    border: "0.5px solid var(--border)",
    color: "var(--text-primary)",
  };

  const labelStyle = {
    color: "var(--text-secondary)",
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      {erreur && (
        <div
          style={{
            backgroundColor: "#2a1020",
            border: "0.5px solid var(--accent)",
            color: "var(--accent)",
          }}
          className="rounded-lg px-4 py-3 text-sm"
        >
          {erreur}
        </div>
      )}

      {/* Équipes */}
      <div
        style={{ backgroundColor: "var(--bg-card)", border: "0.5px solid var(--border)" }}
        className="rounded-xl p-6 flex flex-col gap-4"
      >
        <h2 className="text-white font-semibold text-xs tracking-widest mb-2">
          ÉQUIPES
        </h2>

        <div className="flex flex-col gap-2">
          <label style={labelStyle} className="text-xs tracking-widest">
            ÉQUIPE DOMICILE
          </label>
          <select
            value={form.equipe_domicile}
            onChange={(e) => {
              set("equipe_domicile", e.target.value);
              set("stade", e.target.value === "Manchester United" ? "Old Trafford" : "Etihad Stadium");
            }}
            style={inputStyle}
            className="rounded-lg px-3 py-2.5 text-sm outline-none"
          >
            <option value="Manchester United">Manchester United</option>
            <option value="Manchester City">Manchester City</option>
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label style={labelStyle} className="text-xs tracking-widest">
            ÉQUIPE ADVERSE
          </label>
          <input
            type="text"
            placeholder="Liverpool, Arsenal..."
            value={form.equipe_exterieure}
            onChange={(e) => set("equipe_exterieure", e.target.value)}
            required
            style={inputStyle}
            className="rounded-lg px-3 py-2.5 text-sm outline-none"
          />
        </div>
      </div>

      {/* Infos match */}
      <div
        style={{ backgroundColor: "var(--bg-card)", border: "0.5px solid var(--border)" }}
        className="rounded-xl p-6 flex flex-col gap-4"
      >
        <h2 className="text-white font-semibold text-xs tracking-widest mb-2">
          INFORMATIONS DU MATCH
        </h2>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <label style={labelStyle} className="text-xs tracking-widest">
              DATE ET HEURE
            </label>
            <input
              type="datetime-local"
              value={form.joue_a}
              onChange={(e) => set("joue_a", e.target.value)}
              required
              style={inputStyle}
              className="rounded-lg px-3 py-2.5 text-sm outline-none"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label style={labelStyle} className="text-xs tracking-widest">
              JOURNÉE
            </label>
            <input
              type="number"
              placeholder="28"
              value={form.matchday}
              onChange={(e) => set("matchday", e.target.value)}
              min={1}
              max={38}
              style={inputStyle}
              className="rounded-lg px-3 py-2.5 text-sm outline-none"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label style={labelStyle} className="text-xs tracking-widest">
            STADE
          </label>
          <input
            type="text"
            value={form.stade}
            onChange={(e) => set("stade", e.target.value)}
            required
            style={inputStyle}
            className="rounded-lg px-3 py-2.5 text-sm outline-none"
          />
        </div>
      </div>

      {/* Prix et capacités */}
      <div
        style={{ backgroundColor: "var(--bg-card)", border: "0.5px solid var(--border)" }}
        className="rounded-xl p-6"
      >
        <h2 className="text-white font-semibold text-xs tracking-widest mb-4">
          PRIX ET CAPACITÉS PAR ZONE
        </h2>
        <div className="grid grid-cols-2 gap-4">
          {(["nord", "sud", "est", "ouest"] as const).map((zone) => (
            <div
              key={zone}
              style={{ border: "0.5px solid var(--border)" }}
              className="rounded-lg p-4"
            >
              <div className="text-white text-xs font-semibold tracking-widest mb-3">
                TRIBUNE {zone.toUpperCase()}
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex flex-col gap-1">
                  <label style={labelStyle} className="text-[10px] tracking-widest">
                    PRIX (£)
                  </label>
                  <input
                    type="number"
                    value={form[`prix_${zone}` as keyof MatchFormData]}
                    onChange={(e) => set(`prix_${zone}` as keyof MatchFormData, e.target.value)}
                    min={1}
                    required
                    style={inputStyle}
                    className="rounded px-3 py-2 text-sm outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label style={labelStyle} className="text-[10px] tracking-widest">
                    CAPACITÉ
                  </label>
                  <input
                    type="number"
                    value={form[`capacite_${zone}` as keyof MatchFormData]}
                    onChange={(e) => set(`capacite_${zone}` as keyof MatchFormData, e.target.value)}
                    min={1}
                    required
                    style={inputStyle}
                    className="rounded px-3 py-2 text-sm outline-none"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => router.push("/admin/matchs")}
          style={{ border: "0.5px solid var(--border)", color: "var(--text-secondary)" }}
          className="flex-1 py-3 text-xs tracking-widest rounded-lg hover:border-white hover:text-white transition-all"
        >
          ANNULER
        </button>
        <button
          type="submit"
          disabled={chargement}
          style={{ backgroundColor: "var(--accent)" }}
          className="flex-1 py-3 text-white text-xs tracking-widest font-semibold rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {chargement
            ? "ENREGISTREMENT..."
            : matchInitial
            ? "ENREGISTRER LES MODIFICATIONS"
            : "CRÉER LE MATCH"}
        </button>
      </div>
    </form>
  );
}