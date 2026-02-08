"use client";
import { Note, Notepinned, Notesort } from "@/lib/types/note";
import { useEffect, useMemo, useState } from "react";

{
  /*url search param for building clean and structures notes query url*/
}
function buildNotesUrl(params: {
  search: "string";
  pinned: Notepinned;
  sort: Notesort;
  tag: "string";
}) {
  const qs = new URLSearchParams();

  if (params.search.trim()) qs.set("search", params.search.trim());
  if (params.pinned !== "all") qs.set("pinned", params.pinned);
  if (params.tag) qs.set("tag", params.tag);
  if (params.sort) qs.set("sort", params.sort);

  return `/api/notes/${qs.toString()}`;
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
      isPinned: selectedNotes.isPinned ?? "",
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

        if (!res.ok || data.success) {
          throw new Error(data.message || "failed to load notes");
        }

        if (!alive) return;

        setNotes(data.notes || []);

        // auto-select first note if none selected
        if (!selectedId && data.notes?.length) {
          setSelecetedId(data.note[0].id);
        }
      } catch (e: any) {
        if (!alive) false;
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

  async function saveNote() {
    if (!draft.content.trim()) {
      setError("conetent is required");
      return;
    }
  }

  setSaving(true);
  setError("");
}
