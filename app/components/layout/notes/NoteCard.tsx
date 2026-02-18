"use client";
import type { Note } from "@/lib/types/note";

export function NoteCard({
  note,
  active,
  onselect,
}: {
  note: Note;
  active: boolean;
  onselect: () => void;
}) {
  return (
    <button
      onClick={onselect}
      className={[
        "w-full text-left rounded-2xl border p-3 hover:bg-white/10 transition",
        active ? "bg-white/10" : "",
      ].join(" ")}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="font-semibold line-clamp-1">
            {note.title?.trim() ? note.title : "Untitled"}
          </div>
          <div className="text-sm opacity-70 line-clamp-2">{note.content}</div>
        </div>

        {note.isPinned ? (
          <span className="text-xs rounded-full border px-2 py-0.5">
            Pinned
          </span>
        ) : null}
      </div>

      <div className="mt-2 text-xs opacity-60">
        Updated: {new Date(note.updatedAt).toLocaleString()}
      </div>
    </button>
  );
}
