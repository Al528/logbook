import { useEffect, useState } from "react";
import { db } from "../../db/db";

export default function SystemPage() {
  const [stats, setStats] = useState({ total: 0, corrupted: 0 });

  useEffect(() => {
    load();
  });

  const load = async () => {
    const notes = await db.notes.toArray();
    const total = notes.length;
    const corrupted = notes.filter((n) => n.decayLevel >= 2).length;
    setStats({ total, corrupted });
  };

  const corruptionRate = stats.total
    ? Math.round((stats.corrupted / stats.total) * 100)
    : 0;

  return (
    <div className="bg-black text-white min-h-screen p-8 font-mono">
      <h1 className="text-xl uppercase mb-6 border-b border-white pb-2">
        Status Sistem
      </h1>
      <p>Jumlah Catatan: {stats.total}</p>
      <p>Korupsi: {stats.corrupted}</p>
      <p>Integritas: {100 - corruptionRate}%</p>
      <div className="mt-4">
        <p className={`${corruptionRate > 50 ? "text-red-500 flicker" : ""}`}>
          {corruptionRate > 50 ? "⚠️ SYSTEM TIDAK STABIL" : "Sistem Nominal"}
        </p>
      </div>
    </div>
  );
}
