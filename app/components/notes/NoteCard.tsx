"use client";
import type { Note } from "@/lib/types/note";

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

        <div className="text-left ml-4 mt-2 flex">
          <h4 className="text-gray-700">{note.tags}</h4>
        </div>

        <div className="flex justify-between  p-3">
          <div>{new Date(note.updatedAt).toLocaleString()}</div>
          <button className="bg-black  text-xs text-white px-6 py-1 rounded-2xl">
            {note?.isPinned ? <span>Pinned</span> : <span>Unpinned</span>}
          </button>
        </div>
      </button>
    </>
  );
}
