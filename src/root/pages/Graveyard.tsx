import { useEffect, useState } from "react";
import { db, type Note } from "../../db/db";

export default function Graveyard() {
  const [deadNotes, setDeadNotes] = useState<Note[]>([]);

  const load = async () => {
    const notes = await db.notes.toArray();
    setDeadNotes(notes.filter((n) => n.decayLevel >= 3));
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="bg-black text-white min-h-screen p-8 font-mono">
      <h1 className="text-xl uppercase mb-6 border-b border-white pb-2">
        Kuburan
      </h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-white">
        {deadNotes.map((n) => (
          <div
            key={n.id}
            className="border-2 border-white p-4 text-center opacity-70 hover:opacity-100 transition"
          >
            <p className="text-sm">{n.title || "Unnamed"}</p>
            <p className="text-xs mt-2 italic">
              Died: {new Date(n.updatedAt).toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
