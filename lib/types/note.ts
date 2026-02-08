export type Note = {
  id: string;
  title: string | null;
  content: string;
  tags: string | null;
  isPinned: boolean;
  createdAt: string;
  updatedAt: string;
};

export type Notesort = "updated_desc" | "created_desc";
export type Notepinned = "all" | "true" | "false";
