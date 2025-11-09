import { useState } from "react";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";

interface AddNotePromptProps {
  onConfirm: (title: string, content: string) => void;
  onCancel: () => void;
}

export default function AddNotePrompt({
  onConfirm,
  onCancel,
}: AddNotePromptProps) {
  const [step, setStep] = useState<"title" | "content">("title");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleKey = (
    e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (step === "title") {
        if (!title.trim()) return;
        setStep("content");
      } else if (step === "content") {
        if (content.trim()) onConfirm(title.trim(), content.trim());
        else onCancel();
      }
    } else if (e.key === "Escape") {
      onCancel();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/95 flex flex-col items-center justify-center text-white font-mono z-50">
      {step === "title" && (
        <>
          <p className="text-lg mb-4 flicker">{"> JUDUL?"}</p>
          <Input
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={handleKey}
            placeholder="tulis judul dan tekan enter"
            className="border-2 border-white bg-transparent p-3 w-72 text-center uppercase focus:outline-none tracking-wide rounded-none"
          />
          <p className="text-xs mt-3 opacity-70">[ENTER untuk lanjut]</p>
        </>
      )}

      {step === "content" && (
        <>
          <p className="text-lg mb-4 flicker">{"> ISI?"}</p>
          <Textarea
            autoFocus
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onKeyDown={handleKey}
            placeholder="tulis isinya dan tekan enter"
            className="border-2 border-white bg-transparent p-3 w-96 h-40 text-sm focus:outline-none tracking-wide rounded-none"
          />
          <p className="text-xs mt-3 opacity-70">[ENTER untuk simpan]</p>
        </>
      )}
    </div>
  );
}
