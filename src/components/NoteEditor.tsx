import { type Note, db } from "../db/db";
import { useState } from "react";
import { Textarea } from "./ui/textarea";

interface NoteEditorProps {
  note: Note;
  onUpdate: (note: Note) => void;
}

export default function NoteEditor({ note, onUpdate }: NoteEditorProps) {
  const [content, setContent] = useState(note.content);

  const handleChange = async (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setContent(value);

    const updated = { ...note, content: value, updatedAt: new Date() };
    await db.notes.put(updated);
    onUpdate(updated);
  };

  return (
    <Textarea
      value={content}
      onChange={handleChange}
      className="w-full h-[80vh] bg-transparent border-2 border-black p-4 focus:outline-none text-lg tracking-tight"
    />
  );
}
