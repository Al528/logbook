import { db } from "../db/db";

/**
 * Simulate note decay based on last updated time.
 * Older notes increase in decay level automatically.
 */

export async function runDecayCycle() {
  const notes = await db.notes.toArray();
  const now = Date.now();

  for (const note of notes) {
    const age = now - new Date(note.updatedAt).getTime();
    const days = age / (1000 * 60 * 60 * 24);

    if (days > 1 && note.decayLevel < 3) {
      const newDecay = Math.min(note.decayLevel + 1, 3);
      const corrupted = newDecay >= 3;
      await db.notes.update(note.id!, {
        decayLevel: newDecay,
        corrupted,
      });
    }
  }
}
