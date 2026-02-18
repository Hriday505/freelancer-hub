"use client";

import type { Note } from "@/lib/types/note";
import { NoteCard } from "./NoteCard";

export function NoteList({
  notes,
  selectedId,
  onSelect,
  loading,
  error,
}: {
  notes: Note[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  loading: boolean;
  error: string;
}) {
  if (error) {
    return (
      <div className="rounded-xl border p-3 text-sm">
        <div className="font-semibold mb-1">Error</div>
        <div>{error}</div>
      </div>
    );
  }

  if (loading)
    return <div className="text-sm opacity-70">Loading notes...</div>;

  if (notes.length === 0) {
    return (
      <div className="text-sm opacity-70">
        No notes yet. Create your first one.
      </div>
    );
  }

  return (
    <ul className="space-y-2 max-h-[70vh] overflow-auto pr-1">
      {notes.map((n) => (
        <li key={n.id}>
          <NoteCard
            note={n}
            active={n.id === selectedId}
            onselect={() => onSelect(n.id)}
          />
        </li>
      ))}
    </ul>
  );
}
