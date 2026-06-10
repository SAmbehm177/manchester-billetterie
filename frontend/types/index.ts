export interface User {
  id: number;
  name: string;
  prenom: string;
  email: string;
  role: "user" | "admin";
  created_at: string;
}

export interface ZoneDisponibilite {
  capacite: number;
  vendus: number;
  disponibles: number;
  prix: number;
}

export interface FootballMatch {
  id: number;
  equipe_domicile: "manchester_united" | "manchester_city";
  equipe_domicile_label: string;
  equipe_exterieure: string;
  joue_a: string;
  stade: string;
  competition: string;
  matchday: number | null;
  status: "programme" | "en_cours" | "fini" | "annule";
  disponibilites: {
    nord: ZoneDisponibilite;
    sud: ZoneDisponibilite;
    est: ZoneDisponibilite;
    ouest: ZoneDisponibilite;
  };
}

export interface Ticket {
  id: number;
  reference: string;
  match: FootballMatch;
  zone: "Nord" | "Sud" | "Est" | "Ouest";
  zone_label: string;
  quantite: number;
  prix_unite: number;
  total_prix: number;
  status: "en_attente" | "confirme" | "annule";
  created_at: string;
}

export interface PaginationMeta {
  current_page: number;
  last_page: number;
  total: number;
}
