"use client";
import type { Notepinned, Notesort } from "@/lib/types/note";

export function NotesToolbar({
  search,
  setSearch,
  tag,
  setTag,
  pinned,
  setPinned,
  sort,
  setSort,
}: {
  search: string;
  setSearch: (v: string) => void;
  tag: string;
  setTag: (v: string) => void;
  pinned: Notepinned;
  setPinned: (v: Notepinned) => void;
  sort: Notesort;
  setSort: (v: Notesort) => void;
}) {
  return (
    <div className="space-y-2 mb-3">
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search notes..."
        className="w-full rounded-xl border px-3 py-2 bg-transparent"
      />

      <div className="grid grid-cols-2 gap-2">
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as Notesort)}
          className="rounded-xl border px-3 py-2 bg-transparent"
        >
          <option value="updated_desc">Recently edited</option>
          <option value="created_desc">Newest created</option>
        </select>

        <select
          value={pinned}
          onChange={(e) => setPinned(e.target.value as Notepinned)}
          className="rounded-xl border px-3 py-2 bg-transparent"
        >
          <option value="all">All</option>
          <option value="true">Pinned</option>
          <option value="false">Unpinned</option>
        </select>
      </div>

      <input
        value={tag}
        onChange={(e) => setTag(e.target.value)}
        placeholder="Filter by tag (e.g. work)"
        className="w-full rounded-xl border px-3 py-2 bg-transparent"
      />
    </div>
  );
}
