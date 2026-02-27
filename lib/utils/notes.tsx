import { Notepinned, Notesort } from "../types/note";

{
  /*url search param for building clean and structures notes query url*/
}
export function buildNotesUrl(params: {
  search: string;
  pinned: Notepinned;
  sort: Notesort | undefined;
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
