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
    return <div>error:{error}</div>;
  }

  if (loading) {
    return <div>Loading Notes...</div>;
  }

  return (
    <>
      <div className="h-[calc(70vh-100px)] overflow-x-hidden overflow-y-scroll w-full mx-auto px-4  ">
        <ul>
          {notes.map((n) => (
            <li key={n.id}>
              <NoteCard
                note={n}
                active={n.id === selectedId}
                onSelect={() => onSelect(n.id)}
              ></NoteCard>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
