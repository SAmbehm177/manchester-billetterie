"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import Navbar from "@/components/Navbar";
import MatchForm from "@/components/MatchForm";
import api from "@/lib/axios";

export default function EditerMatchPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { user } = useAuthStore();
  const router = useRouter();
  const [match, setMatch] = useState<any>(null);
  const [chargement, setChargement] = useState(true);

  useEffect(() => {
    if (!user || user.role !== "admin") { router.push("/"); return; }
    fetchMatch();
  }, [user]);

  const fetchMatch = async () => {
    try {
      const { id } = await params;
      const { data } = await api.get(`/admin/matchs/${id}`);
      setMatch(data.data);
    } catch {
      router.push("/admin/matchs");
    } finally {
      setChargement(false);
    }
  };

  if (chargement) {
    return (
      <>
        <Navbar />
        <div
          style={{ backgroundColor: "var(--bg-secondary)", color: "var(--text-muted)" }}
          className="min-h-screen flex items-center justify-center text-sm"
        >
          Chargement...
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div style={{ backgroundColor: "var(--bg-secondary)" }} className="min-h-screen px-8 py-10">
        <div className="max-w-2xl mx-auto">
          <p style={{ color: "var(--text-muted)" }} className="text-xs tracking-widest mb-2">
            ADMIN · MATCHS
          </p>
          <h1 className="text-white font-black text-3xl uppercase mb-8">
            Éditer le match
          </h1>
          <MatchForm matchInitial={match} />
        </div>
      </div>
    </>
  );
}