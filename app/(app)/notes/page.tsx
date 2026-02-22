"use client";
import { Note, Notepinned, Notesort } from "@/lib/types/note";
import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import { buildNotesUrl } from "@/lib/utils/notes";
import { NotesShell } from "@/app/components/notes/NotesShell";
import { NoteDraft } from "@/app/components/notes/NoteEditor";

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
  const [sort, setsort] = useState<Notesort | undefined>("updated_desc");

  //draft (editor state) separate from list

  const [draft, setDraft] = useState<NoteDraft>({
    id: "" as string | "",
    title: "" as string | "",
    content: "" as string | "",
    tags: "" as string | "",
    isPinned: false as boolean | false,
  });

  const setDraftState = (updater: (prev: NoteDraft) => NoteDraft) =>
    setDraft((prev) => updater(prev));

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
      <NotesShell
        notes={notes}
        selectedId={selectedId}
        setSelectId={setSelecetedId}
        loading={loading}
        error={error}
        search={search}
        setSearch={setSearch}
        tags={tag}
        setTag={setTag}
        pinned={pinned}
        setPinned={setPinned}
        sort={sort}
        setSort={setsort}
        onNew={startNewNote}
        draft={draft}
        setDraft={setDraftState}
        saving={saving}
        onSave={saveNote}
        onDelete={deleteNotes}
      ></NotesShell>
    </>
  );
}
