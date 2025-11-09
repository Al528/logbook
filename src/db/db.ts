// src/db.ts
import Dexie, { type Table } from "dexie";

/**
 * NOTE MODEL
 * - decayLevel: 0 (fresh) → 3 (fully corrupted)
 * - corrupted: whether the note is currently unstable/dead
 * - decayStartAt: when decay began
 * - deadAt: when it fully decayed
 * - history: log of significant events for the timeline
 */
export interface Note {
  id?: number;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
  decayLevel: number; // 0 fresh → 3 corrupted
  corrupted: boolean;
  archived?: boolean;
  decayStartAt?: number | null;
  deadAt?: number | null;
  history?: { time: number; event: string }[];
}

/** A DeadNote is a Note that has crossed the corruption threshold */
export interface DeadNote extends Note {
  deadAt: number; // guaranteed
  corrupted: true;
}

/**
 * DATABASE
 */
export class LogbookDB extends Dexie {
  notes!: Table<Note, number>;
  graveyard!: Table<DeadNote, number>;

  constructor() {
    super("logbook");

    // Define tables and indexes
    this.version(1).stores({
      notes: "++id, title, createdAt, updatedAt, decayLevel, corrupted",
      graveyard: "++id, deadAt", // now included
    });

    // Optional seed
    this.on("populate", async () => {
      await this.notes.add({
        title: "SYSTEM ONLINE",
        content: "Welcome to Logbook.exe. The machine remembers.",
        createdAt: new Date(),
        updatedAt: new Date(),
        decayLevel: 0,
        corrupted: false,
        history: [{ time: Date.now(), event: "Created" }],
      });
    });
  }

  /**
   * Adds a new note
   */
  async addNote(title: string, content: string) {
    const now = new Date();
    const note: Note = {
      title,
      content,
      createdAt: now,
      updatedAt: now,
      decayLevel: 0,
      corrupted: false,
      history: [{ time: now.getTime(), event: "Created" }],
    };
    return await this.notes.add(note);
  }

  /**
   * Revives a note (resets decay & corruption)
   */
  async reviveNote(id: number) {
    const note = await this.notes.get(id);
    if (!note) return;

    const now = Date.now();
    const updated: Partial<Note> = {
      decayLevel: 0,
      corrupted: false,
      updatedAt: new Date(),
      decayStartAt: null,
      deadAt: null,
      history: (note.history ?? []).concat({ time: now, event: "Revived" }),
    };

    await this.notes.update(id, updated);
  }

  /**
   * Moves a dead note to the graveyard.
   * Call this when decayLevel >= 3 or corruption threshold reached.
   */
  async buryNote(id: number) {
    const note = await this.notes.get(id);
    if (!note) return;

    const now = Date.now();
    const deadNote: DeadNote = {
      ...note,
      corrupted: true,
      deadAt: now,
      history: (note.history ?? []).concat({ time: now, event: "Died" }),
    };

    await this.transaction("rw", this.notes, this.graveyard, async () => {
      await this.graveyard.add(deadNote);
      await this.notes.delete(id);
    });
  }

  /**
   * Increments decay level of all notes (for your decay engine)
   */
  async decayTick() {
    const notes = await this.notes.toArray();
    const now = Date.now();

    for (const note of notes) {
      const msSinceUpdate = now - note.updatedAt.getTime();
      const DECAY_MS = 1000 * 60 * 60 * 24 * 3; // 3 days
      const ratio = Math.min(msSinceUpdate / DECAY_MS, 1);
      const level = Math.floor(ratio * 3);

      if (level !== note.decayLevel) {
        await this.notes.update(note.id!, {
          decayLevel: level,
          decayStartAt: note.decayStartAt ?? now,
        });
      }

      // If note reached corruption
      if (level >= 3 && !note.deadAt) {
        await this.buryNote(note.id!);
      }
    }
  }
}

// Export a singleton instance
export const db = new LogbookDB();
