import { useEffect, useState } from "react";
import { db, type Note } from "../../db/db";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { SkipBackIcon } from "lucide-react";
import { motion } from "framer-motion";

export default function NoteView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState<Note | null>(null);
  const [decayRatio, setDecayRatio] = useState(1); // 1 = fully stable

  // Load note once
  useEffect(() => {
    loadNote();
  });

  const loadNote = async () => {
    const n = await db.notes.get(Number(id));
    if (n) {
      setNote(n);
      updateDecayRatio(n);
    }
  };

  // Regular decay check loop
  useEffect(() => {
    if (!note) return;
    const interval = setInterval(async () => {
      await db.decayTick();
      const updated = await db.notes.get(note.id!);
      if (updated) {
        setNote(updated);
        updateDecayRatio(updated);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [note]);

  const updateDecayRatio = (n: Note) => {
    const now = Date.now();
    const timeSinceUpdate = now - n.updatedAt.getTime();
    const DECAY_MS = 1000 * 60 * 60 * 24 * 3; // 3 days
    // Invert decay: 1 = fresh, 0 = fully decayed
    const ratio = 1 - Math.min(timeSinceUpdate / DECAY_MS, 1);
    setDecayRatio(ratio);
  };

  const handleChange = async (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (!note) return;
    const updated: Note = {
      ...note,
      content: e.target.value,
      updatedAt: new Date(),
      decayLevel: 0,
      corrupted: false,
      decayStartAt: null,
      deadAt: null,
      history: (note.history ?? []).concat({
        time: Date.now(),
        event: "Edited / Revived",
      }),
    };
    await db.notes.put(updated);
    setNote(updated);
    setDecayRatio(1); // immediately mark as fully fresh
  };

  if (!note) return <p className="p-8">Note missing.</p>;

  const isDying = note.decayLevel === 2;
  const isDead = note.decayLevel >= 3 || note.corrupted;

  return (
    <div
      className={`p-8 min-h-screen font-mono transition-all duration-500 ${
        isDead
          ? "bg-red-950 text-red-100 flicker"
          : isDying
            ? "bg-amber-950 text-amber-100"
            : "bg-neutral-100 text-black"
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <Button
          onClick={() => navigate("/notes")}
          className="border-2 border-black px-3 py-1 rounded-none"
        >
          <SkipBackIcon /> Kembali
        </Button>

        {/* Death Timeline Bar */}
        <div className="flex-1 mx-6">
          <div className="w-full h-2 bg-black/20 rounded-full overflow-hidden">
            <motion.div
              className={`h-full ${
                isDead
                  ? "bg-red-600"
                  : isDying
                    ? "bg-amber-500"
                    : "bg-green-500"
              }`}
              animate={{ width: `${decayRatio * 100}%` }}
              transition={{ ease: "easeInOut", duration: 0.6 }}
            />
          </div>
          <p className="text-xs mt-1 opacity-70">
            {isDead
              ? "⚠️ Note corrupted — moved to Graveyard"
              : isDying
                ? "Note integrity failing…"
                : decayRatio < 0.9
                  ? "Note slowly decaying..."
                  : "Stable"}
          </p>
        </div>
      </div>

      <Textarea
        value={note.content}
        onChange={handleChange}
        disabled={isDead}
        className={`w-full h-[80vh] bg-transparent border-2 border-black p-4 focus:outline-none text-lg tracking-tight rounded-none transition-colors duration-300 ${
          isDead
            ? "line-through opacity-70 cursor-not-allowed"
            : "hover:bg-neutral-50"
        }`}
      />

      {isDead && (
        <div className="mt-4 text-sm text-red-400 italic">
          This note has decayed beyond recovery.
        </div>
      )}
    </div>
  );
}
