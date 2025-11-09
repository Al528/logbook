import { useEffect, useState } from "react";
import { db, type Note } from "../../db/db";
import { runDecayCycle } from "../../utils/decayEngine";
import NoteCard from "../../components/NoteCard";
import AddNotePrompt from "../../components/AddNotePrompt";
import NavBar from "../../components/NavBar";
import { Button } from "@/components/ui/button";

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [showPrompt, setShowPrompt] = useState(false);

  const loadNotes = async () => {
    await runDecayCycle();
    const all = await db.notes.toArray();
    setNotes(all.sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime()));
  };

  useEffect(() => {
    loadNotes();
  }, []);

  const createNote = async (title: string, content: string) => {
    await db.notes.add({
      title: title || "Untitled",
      content: content || "",
      createdAt: new Date(),
      updatedAt: new Date(),
      decayLevel: 0,
      corrupted: false,
    });
    setShowPrompt(false);
    loadNotes();
  };

  return (
    <div className="font-mono bg-background text-foreground min-h-screen p-8">
      <NavBar />

      <main className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {notes.map((n) => (
          <NoteCard key={n.id} note={n} refresh={loadNotes} />
        ))}
      </main>

      <Button
        onClick={() => setShowPrompt(true)}
        className="fixed bottom-6 right-6 border-4 border-black bg-white text-black text-2xl w-12 h-12 flex items-center justify-center hover:bg-black hover:text-white transition rounded-none"
      >
        +
      </Button>

      {showPrompt && (
        <AddNotePrompt
          onConfirm={createNote}
          onCancel={() => setShowPrompt(false)}
        />
      )}
    </div>
  );
}
