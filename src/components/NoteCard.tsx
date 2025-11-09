import { type Note, db } from "../db/db";
import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { X } from "lucide-react";

interface NoteCardProps {
  note: Note;
  refresh: () => void;
}

export default function NoteCard({ note, refresh }: NoteCardProps) {
  const navigate = useNavigate();

  const handleDelete = async () => {
    await db.notes.delete(note.id!);
    refresh();
  };

  const decayColors = [
    "bg-white text-black",
    "bg-gray-100 text-black",
    "bg-gray-400 text-black",
    "bg-red-950 text-red-100 flicker",
  ];

  return (
    <div
      className={`border-4 border-black p-4 select-none cursor-pointer transition ${decayColors[note.decayLevel]}`}
      onClick={() => navigate(`/note/${note.id}`)}
    >
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-lg font-bold uppercase truncate">
          {note.title || "Untitled"}
        </h2>
        <Button
          onClick={(e) => {
            e.stopPropagation();
            handleDelete();
          }}
          className="border-2 border-black px-2 hover:bg-black hover:text-white rounded-none"
        >
          <X />
        </Button>
      </div>
      <p className="text-sm line-clamp-3 opacity-80">
        {note.content || "Empty note."}
      </p>
    </div>
  );
}
