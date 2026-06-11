import { create } from "zustand";
import { FootballMatch } from "@/types";

export interface CartItem {
  match: FootballMatch;
  zone: "Nord" | "Sud" | "Est" | "Ouest";
  zoneLabel: string;
  quantite: number;
  prixUnite: number;
  totalPrix: number;
}

interface CartStore {
  items: CartItem[];
  ajouterAuPanier: (item: CartItem) => void;
  retirerDuPanier: (matchId: number, zone: string) => void;
  viderPanier: () => void;
  total: () => number;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],

  ajouterAuPanier: (item) => {
    set((state) => {
      const existe = state.items.find(
        (i) => i.match.id === item.match.id && i.zone === item.zone
      );
      if (existe) {
        return {
          items: state.items.map((i) =>
            i.match.id === item.match.id && i.zone === item.zone
              ? {
                  ...i,
                  quantite: i.quantite + item.quantite,
                  totalPrix: (i.quantite + item.quantite) * i.prixUnite,
                }
              : i
          ),
        };
      }
      return { items: [...state.items, item] };
    });
  },

  retirerDuPanier: (matchId, zone) => {
    set((state) => ({
      items: state.items.filter(
        (i) => !(i.match.id === matchId && i.zone === zone)
      ),
    }));
  },

  viderPanier: () => set({ items: [] }),

  total: () =>
    get().items.reduce((acc, item) => acc + item.totalPrix, 0),
}));