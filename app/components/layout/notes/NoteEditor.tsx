"use client";

export type NoteDraft = {
  id: string | "";
  title: string;
  content: string;
  tags: string;
  isPinned: boolean;
};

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
    <div className="rounded-2xl border bg-white/5 p-4">
      <div className="flex items-center justify-between gap-2 mb-3">
        <div>
          <h2 className="text-lg font-semibold">
            {draft.id ? "Edit Note" : "New Note"}
          </h2>
          <div className="text-xs opacity-60">
            {draft.id
              ? "Edit and press Save to update."
              : "Write and press Save to create."}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {draft.id ? (
            <button
              onClick={onDelete}
              disabled={saving}
              className="px-3 py-1.5 rounded-xl border hover:bg-white/10 disabled:opacity-60"
            >
              Delete
            </button>
          ) : null}

          <button
            onClick={onSave}
            disabled={saving || !draft.content.trim()}
            className="px-4 py-1.5 rounded-xl border hover:bg-white/10 disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save"}
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <input
          value={draft.title}
          onChange={(e) => setDraft((p) => ({ ...p, title: e.target.value }))}
          placeholder="Title (optional)"
          className="w-full rounded-xl border px-3 py-2 bg-transparent"
        />

        <textarea
          value={draft.content}
          onChange={(e) => setDraft((p) => ({ ...p, content: e.target.value }))}
          placeholder="Write your note..."
          className="w-full min-h-[320px] rounded-xl border px-3 py-2 bg-transparent"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          <input
            value={draft.tags}
            onChange={(e) => setDraft((p) => ({ ...p, tags: e.target.value }))}
            placeholder='Tags (comma separated, e.g. "work,ideas")'
            className="w-full rounded-xl border px-3 py-2 bg-transparent"
          />

          <label className="flex items-center gap-2 rounded-xl border px-3 py-2">
            <input
              type="checkbox"
              checked={draft.isPinned}
              onChange={(e) =>
                setDraft((p) => ({ ...p, isPinned: e.target.checked }))
              }
            />
            <span>Pin this note</span>
          </label>
        </div>
      </div>
    </div>
  );
}
