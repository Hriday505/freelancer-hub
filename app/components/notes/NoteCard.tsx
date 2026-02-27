"use client";
import type { Note } from "@/lib/types/note";
import { Badge } from "@/components/ui/badge";
import { FormatDate } from "@/lib/utils/date";

export function NoteCard({
  note,
  active,
  onSelect,
}: {
  note: Note;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <>
      <button
        onClick={onSelect}
        className="bg-gray-300 w-full gap-10 m-3 cursor-pointer rounded-2xl mx-auto hover:bg-white transition-colors duration-300 border border-gray-300 hover:border-gray-400  "
      >
        <h2 className="text-md font-semibold text-left ml-4 mt-2">
          {note.title?.trim() ? note.title : "Untitled"}
        </h2>
        <p className="text-left ml-4 mt-2">{note.content}</p>

        <div className="text-left ml-2 mt-2 flex">
          <Badge className="ml-2">{note.tags}</Badge>
        </div>

        <div className="flex justify-between  p-3">
          <div>{FormatDate(note.updatedAt)}</div>
          <button className="bg-black  text-xs text-white px-6 py-1 rounded-2xl">
            {note?.isPinned ? <span>Pinned</span> : <span>Unpinned</span>}
          </button>
        </div>
      </button>
    </>
  );
}
