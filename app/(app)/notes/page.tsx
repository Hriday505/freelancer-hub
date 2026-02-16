"use client";
import { Note, Notepinned, Notesort } from "@/lib/types/note";
import axios from "axios";
import { useEffect, useMemo, useState } from "react";

{
  /*url search param for building clean and structures notes query url*/
}
function buildNotesUrl(params: {
  search: string;
  pinned: Notepinned;
  sort: Notesort;
  tag: string;
}) {
  const qs = new URLSearchParams();

  if (params.search.trim()) qs.set("search", params.search.trim());
  if (params.pinned !== "all") qs.set("pinned", params.pinned);
  if (params.tag) qs.set("tag", params.tag);
  if (params.sort) qs.set("sort", params.sort);

  const query = qs.toString();
  return query ? `/api/notes?${query}` : "/api/notes";
}

export default function NotesPage() {
  //server data
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedId, setSelecetedId] = useState<string | null>(null);

  //page state
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string>("");

  //filter Notes(UI state)
  const [search, setSearch] = useState("");
  const [tag, setTag] = useState("");
  const [pinned, setPinned] = useState<Notepinned>("all");
  const [sort, setsort] = useState<Notesort>("updated_desc");

  //draft (editor state) separate from list

  const [draft, setDraft] = useState({
    id: "" as string | "",
    title: "" as string | "",
    content: "" as string | "",
    tags: "" as string | "",
    isPinned: false as boolean | false,
  });

  //selected notes from list
  const selectedNotes = useMemo(() => {
    return notes.find((n) => n.id === selectedId) || null;
  }, [notes, selectedId]);

  // When a note is selected, load it into draft
  useEffect(() => {
    if (!selectedNotes) return;
    setDraft({
      id: selectedNotes.id,
      title: selectedNotes.title ?? "",
      content: selectedNotes.content ?? "",
      tags: selectedNotes.tags ?? "",
      isPinned: selectedNotes.isPinned ?? false,
    });
  }, [selectedNotes]);

  //fetch notes(debounced)
  useEffect(() => {
    let alive = true;

    const typing = setTimeout(async () => {
      setLoading(true);
      setError("");

      try {
        const url = buildNotesUrl({ search, tag, pinned, sort });
        const res = await fetch(url);
        const data = await res.json();

        if (!data.success) {
          throw new Error(data.message || "failed to load notes");
        }

        if (!alive) return;

        setNotes(data.notes || []);

        // auto-select first note if none selected
        if (!selectedId && data.notes?.length) {
          setSelecetedId(data.notes[0].id);
        }
      } catch (e: any) {
        if (!alive) return;
        setError(e.message || "server error");
      } finally {
        if (!alive) return;
        setLoading(false);
      }
    }, 350);

    return () => {
      alive = false;
      clearTimeout(typing);
    };
  }, [search, tag, pinned, sort]);

  function startNewNote() {
    setSelecetedId(null);
    setDraft({
      id: "",
      title: "",
      content: "",
      tags: "",
      isPinned: false,
    });
  }

  {
    /*save notes */
  }
  async function saveNote() {
    if (!draft.content.trim()) {
      setError("conetent is required");
      return;
    }

    setSaving(true);
    setError("");

    try {
      const payload = {
        title: draft.title.trim() ? draft.title.trim() : null,
        content: draft.content,
        tags: draft.tags?.trim() ? draft.tags.trim() : null,
        isPinned: draft.isPinned,
      };
      const isUpdate = Boolean(draft.id);
      const res = isUpdate
        ? await axios.patch(`/api/notes`, {
            id: draft.id,
            ...payload,
          })
        : await axios.post(`/api/notes`, payload);

      const data = res.data;

      if (!data.success) throw new Error(data.message || "saved failed");

      const saved: Note = data.note;

      setNotes((prev) => {
        const exist = prev.some((n) => n.id === saved.id);
        const next = exist
          ? prev.map((n) => (n.id === saved.id ? saved : n))
          : [saved, ...prev];

        next.sort((a, b) => {
          if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1;
          return (
            new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
          );
        });

        return next;
      });

      setSelecetedId(saved.id);
      setDraft({
        id: saved.id,
        title: saved.title ?? "",
        content: saved.content ?? "",
        tags: saved.tags ?? "",
        isPinned: saved.isPinned,
      });
    } catch (e: any) {
      setError(e?.message || "server error");
      console.log("failed");
    } finally {
      setSaving(false);
    }
  }

  {
    /*delete notes */
  }
  async function deleteNotes() {
    if (!draft.id) return;
    if (!confirm("Delete this note?")) return;
    setSaving(true);
    setError("");

    try {
      const res = await axios.delete(`/api/notes`, {
        data: { id: draft.id },
      });

      const data = res.data;

      if (!data.success) throw new Error(data.message || "Delete failed");

      setNotes((prev) => prev.filter((n) => n.id !== draft.id));
      startNewNote();
    } catch (e: any) {
      setError(e?.message || "Server error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <div className="min-h-[calc(100vh-80px)] p-4">
        <div className="grid grid-cols-1 md:grid-cols-[360px_1fr] gap-4">
          {/* LEFT: LIST PANEL */}
          <div className="rounded-2xl border bg-white/5 p-4">
            <div className="flex items-center justify-between gap-2 mb-3">
              <h2 className="text-lg font-semibold">Notes</h2>
              <button
                onClick={startNewNote}
                className="px-3 py-1.5 rounded-xl border hover:bg-white/10"
              >
                + New
              </button>
            </div>

            <div className="space-y-2 mb-3">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search Notes"
                className="w-full rounded-xl border px-3 py-2 bg-transparent"
              />

              <div className="grid grid-cols-2 gap-2">
                <select
                  value={sort}
                  className="rounded-xl border px-3 py-2 bg-transparent"
                  onChange={(e) => setsort(e.target.value as Notesort)}
                >
                  <option value="updated_desc">Recently Edited</option>
                  <option value="created_desc">Recently Created</option>
                </select>

                <select
                  value={pinned}
                  onChange={(e) => setPinned(e.target.value as Notepinned)}
                  className="rounded-xl border px-3 py-2 bg-transparent"
                >
                  <option value="all">All</option>
                  <option value="true">Pinned</option>
                  <option value="false">UnPinned</option>
                </select>
              </div>

              <input
                value={tag}
                onChange={(e) => setTag(e.target.value)}
                placeholder="Filter by tag (e.g. work)"
                className="w-full rounded-xl border px-3 py-2 bg-transparent"
              />
            </div>
            {error ? (
              <div className="rounded-xl border p-3 text-sm">
                <div className="font-semibold mb-1">Error</div>
                <div>{error}</div>
              </div>
            ) : null}

            {loading ? (
              <div className="text-sm opacity-70">Loading notes...</div>
            ) : notes.length === 0 ? (
              <div className="text-sm opacity-70">Loading notes...</div>
            ) : (
              <ul className="space-y-2 max-h-[70vh] overflow-auto pr-1">
                {notes.map((n) => {
                  const active = n.id === selectedId;

                  return (
                    <li key={n.id}>
                      <button
                        onClick={() => setSelecetedId(n.id)}
                        className={[
                          "w-full text-left rounded-2xl border p-3 hover:bg-white/10 transition",
                          active ? "bg-white/10" : "",
                        ].join(" ")}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="font-semibold line-clamp-1">
                              {n.title?.trim() ? n.title : "untititle"}
                            </div>
                          </div>

                          <div className="text-sm opacity-70 line-clamp-2">
                            {n.content}
                          </div>
                          {n.isPinned ? (
                            <div className="text-sm opacity-70 line-clamp-2">
                              {n.content}
                            </div>
                          ) : null}
                        </div>

                        <div className="mt-2 text-xs opacity-60">
                          Updated:{new Date(n.updatedAt).toLocaleString()}
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* RIGHT: EDITOR PANEL */}
          <div className="rounded-2xl border bg-white/5 p-4">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div>
                <h2 className="text-lg font-semibold">
                  {draft.id ? "Edit Note" : "New Note"}
                </h2>
                <div className="text-xs opacity-60">
                  {draft.id
                    ? "Changes update automatically in DB when you hit Save."
                    : "Create a note and save it"}
                </div>
              </div>

              <div className="flex items-center gap-2">
                {draft.id ? (
                  <button
                    onClick={deleteNotes}
                    disabled={saving}
                    className="px-3 py-1.5 rounded-xl border hover:bg-white/10 disabled:opacity-60"
                  >
                    Delete
                  </button>
                ) : null}

                <button
                  onClick={saveNote}
                  disabled={saving || !draft.content.trim()}
                  className="px-4 py-1.5 rounded-xl border hover:bg-white/10 disabled:opacity-60"
                >
                  {saving ? "saving" : "save"}
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <input
                value={draft.title}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, title: e.target.value }))
                }
                placeholder="draft.content.trim()"
                className="w-full rounded-xl border px-3 py-2 bg-transparent"
              />

              <textarea
                value={draft.content}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, content: e.target.value }))
                }
                className="w-full rounded-xl border px-3 py-2 bg-transparent"
              ></textarea>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <input
                  value={draft.tags}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, tags: e.target.value }))
                  }
                  placeholder='Tags (comma separated, e.g. "work,ideas")'
                  className="w-full rounded-xl border px-3 py-2 bg-transparent"
                />
                <label className="flex items-center gap-2 rounded-xl border px-3 py-2">
                  <input
                    type="checkbox"
                    checked={draft?.isPinned}
                    onChange={(e) =>
                      setDraft((p) => ({ ...p, isPinned: e.target.checked }))
                    }
                  />
                  <span>Pin this note</span>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
