"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import Navbar from "@/components/Navbar";
import MatchForm from "@/components/MatchForm";

export default function CreerMatchPage() {
  const { user } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!user || user.role !== "admin") router.push("/");
  }, [user]);

  return (
    <>
      <Navbar />
      <div style={{ backgroundColor: "var(--bg-secondary)" }} className="min-h-screen px-8 py-10">
        <div className="max-w-2xl mx-auto">
          <p style={{ color: "var(--text-muted)" }} className="text-xs tracking-widest mb-2">
            ADMIN · MATCHS
          </p>
          <h1 className="text-white font-black text-3xl uppercase mb-8">
            Ajouter un match
          </h1>
          <MatchForm />
        </div>
      </div>
    </>
  );
}