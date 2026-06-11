"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { useCartStore } from "@/store/cartStore";
import { useEffect, useState } from "react";
import api from "@/lib/axios";

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const { items } = useCartStore();
  const router = useRouter();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const nombreArticles = mounted
    ? items.reduce((acc, i) => acc + i.quantite, 0)
    : 0;

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
    } catch {
      // on continue même si la requête échoue
    } finally {
      logout();
      router.push("/");
    }
  };

  const isActive = (href: string) =>
    mounted && (pathname === href || pathname.startsWith(href + "/"));

  const navLinkStyle = (href: string) => ({
    color: isActive(href) ? "var(--accent)" : "var(--text-secondary)",
    borderBottom: isActive(href) ? "2px solid var(--accent)" : "2px solid transparent",
    paddingBottom: "2px",
  });

  return (
    <nav
      style={{ backgroundColor: "var(--bg-primary)", borderBottom: "0.5px solid var(--border)" }}
      className="sticky top-0 z-50 px-8 h-14 flex items-center justify-between"
    >
      <Link href="/" className="flex items-center gap-3">
        <div
          style={{ backgroundColor: "var(--accent)" }}
          className="w-7 h-7 rounded flex items-center justify-center text-white font-semibold text-sm"
        >
          M
        </div>
        <div className="leading-tight">
          <div className="text-white font-semibold text-sm tracking-wide">
            MANCHESTER
          </div>
          <div style={{ color: "var(--accent)" }} className="text-[9px] tracking-widest">
            BILLETTERIE OFFICIELLE
          </div>
        </div>
      </Link>

      <div className="flex items-center gap-8">
        <Link
          href="/matchs"
          style={navLinkStyle("/matchs")}
          className="text-xs tracking-widest hover:text-white transition-colors"
        >
          MATCHS
        </Link>
        <Link
          href="/abonnements"
          style={navLinkStyle("/abonnements")}
          className="text-xs tracking-widest hover:text-white transition-colors"
        >
          ABONNEMENTS
        </Link>
        {user?.role === "admin" && (
          <Link
            href="/admin"
            style={navLinkStyle("/admin")}
            className="text-xs tracking-widest transition-colors"
          >
            ADMIN
          </Link>
        )}
      </div>

      <div className="flex items-center gap-3">
        {user ? (
          <>
            <Link
              href="/compte/tickets"
              style={navLinkStyle("/compte/tickets")}
              className="text-xs tracking-widest hover:text-white transition-colors"
            >
              MES TICKETS
            </Link>
            <Link
              href="/panier"
              style={{ backgroundColor: "var(--accent)" }}
              className="px-4 py-1.5 text-xs tracking-widest rounded text-white hover:opacity-90 transition-opacity flex items-center gap-2"
            >
              PANIER
              {nombreArticles > 0 && (
                <span className="bg-white text-black rounded-full w-4 h-4 flex items-center justify-center text-[10px] font-black">
                  {nombreArticles}
                </span>
              )}
            </Link>
            <button
              onClick={handleLogout}
              style={{ border: "0.5px solid var(--border)", color: "var(--text-primary)" }}
              className="px-4 py-1.5 text-xs tracking-widest rounded hover:border-white transition-colors"
            >
              DÉCONNEXION
            </button>
          </>
        ) : (
          <>
            <Link
              href="/connexion"
              style={{ border: "0.5px solid var(--border)", color: "var(--text-primary)" }}
              className="px-4 py-1.5 text-xs tracking-widest rounded hover:border-white transition-colors"
            >
              CONNEXION
            </Link>
            <Link
              href="/panier"
              style={{ backgroundColor: "var(--accent)" }}
              className="px-4 py-1.5 text-xs tracking-widest rounded text-white hover:opacity-90 transition-opacity flex items-center gap-2"
            >
              PANIER
              {nombreArticles > 0 && (
                <span className="bg-white text-black rounded-full w-4 h-4 flex items-center justify-center text-[10px] font-black">
                  {nombreArticles}
                </span>
              )}
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}