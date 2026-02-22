"use client";
export type NoteDraft = {
  id: string | "";
  title: string;
  content: string;
  tags: string;
  isPinned: boolean;
};
import { MoveRightIcon } from "lucide-react";
export function NoteEditor({
  draft,
  setDraft,
  saving,
  onSave,
  onDelete,
}: {
  draft: NoteDraft;
  setDraft: (updater: (prev: NoteDraft) => NoteDraft) => void;
  saving: boolean;
  onSave: () => void;
  onDelete: () => void;
}) {
  return (
    <>
      <div className="w-full max-w-6xl p-4">
        <div className="flex justify-between gap-36 p-2">
          <span className="px-3 flex bg-gray-400 text-white  py-1 rounded-2xl  font-semibold text-md">
            {draft.id ? "Edit Note" : "New Note"}
            <MoveRightIcon className="ml-2 mt-1 inline-block w-5 h-5" />
          </span>

          <div className="text-md font-semibold">
            {draft.id
              ? "Edit and Press to Save Note"
              : "Write and Press to Save Note"}
          </div>
        </div>

        <h1 className=" text-2xl font-semibold p-3">Write Down Your Notes</h1>

        <input
          type="text"
          value={draft.title}
          onChange={(e) => setDraft((p) => ({ ...p, title: e.target.value }))}
          placeholder="Title (Optional)"
          className="w-full h-10 p-4  border border-gray-300 rounded-2xl mt-4 mb-2"
        />
        <textarea
          value={draft.content}
          onChange={(e) => setDraft((p) => ({ ...p, content: e.target.value }))}
          placeholder="Description"
          className="w-full h-36 p-4  border border-gray-300 rounded-2xl mt-4 mb-2"
        ></textarea>
        <input
          type="text"
          value={draft.tags}
          onChange={(e) => setDraft((p) => ({ ...p, tags: e.target.value }))}
          placeholder="Tags"
          className="w-full h-10 p-4  border border-gray-300 rounded-2xl mt-4 mb-2"
        />
        <div className="p-3 flex justify-between items-center">
          <label htmlFor="" className="flex gap-3">
            <input
              type="checkbox"
              checked={draft.isPinned}
              onChange={(e) =>
                setDraft((p) => ({ ...p, isPinned: e.target.checked }))
              }
            />
            <span>Pin This Note</span>
          </label>

          <div className="flex gap-8">
            <div className="bg-black text-white px-6 py-1 rounded-2xl  cursor-pointer">
              {draft.id ? (
                <button onClick={onDelete} disabled={saving}>
                  Delete
                </button>
              ) : null}
            </div>

            <button
              className="bg-black text-white px-6 py-1 rounded-2xl  cursor-pointer"
              onClick={onSave}
              disabled={saving || !draft.content.trim()}
            >
              {saving ? "Saving" : "Save"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
