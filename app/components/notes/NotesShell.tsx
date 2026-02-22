"use client";

import { Note, Notepinned, Notesort } from "@/lib/types/note";
import { NotesToolbar } from "./NotesToolbar";
import { NoteList } from "./NoteList";
import { NoteEditor, type NoteDraft } from "./NoteEditor";
import { Button } from "@/components/ui/button";

export function NotesShell({
  notes,
  selectedId,
  setSelectId,
  loading,
  error,
  search,
  setSearch,
  tags,
  setTag,
  pinned,
  setPinned,
  sort,
  setSort,
  onNew,
  draft,
  setDraft,
  saving,
  onSave,
  onDelete,
}: {
  notes: Note[];
  selectedId: string | null;
  setSelectId: (id: string | null) => void;
  loading: boolean;
  error: string | "";
  search: string;
  setSearch: (v: string) => void;
  tags: string;
  setTag: (v: string) => void;
  pinned: Notepinned;
  setPinned: (v: Notepinned) => void;
  sort: Notesort;
  setSort: (v: Notesort) => void;
  onNew: () => void;
  draft: NoteDraft;
  setDraft: (updater: (prev: NoteDraft) => NoteDraft) => void;
  saving: boolean;
  onSave: () => void;
  onDelete: () => void;
}) {
  return (
    <>
      <div className="w-full  mx-auto p-6 m-3 ">
        <div className="flex justify-between gap-16">
          <div>
            <NotesToolbar
              search={search}
              setSearch={setSearch}
              tags={tags}
              setTag={setTag}
              pinned={pinned}
              setPinned={setPinned}
              sort={sort}
              setSort={setSort}
            ></NotesToolbar>

            <div className="flex justify-between p-3 ml-2">
              <h2 className="text-2xl font-semibold">Notes</h2>
              <Button className="w-30 rounded-2xl -mr-2" onClick={onNew}>
                +New
              </Button>
            </div>

            <NoteList
              notes={notes}
              selectedId={selectedId}
              onSelect={(id) => setSelectId(id)}
              loading={loading}
              error={error}
            ></NoteList>
          </div>

          <div>
            <NoteEditor
              draft={draft}
              setDraft={setDraft}
              onSave={onSave}
              saving={saving}
              onDelete={onDelete}
            ></NoteEditor>
          </div>
        </div>
      </div>
    </>
  );
}
