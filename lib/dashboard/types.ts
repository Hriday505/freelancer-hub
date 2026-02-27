//lib dashboard/ types.ts

import { types } from "node:util";

export type Taskmini = {
  id: string;
  title: string;
  status: string;
  dueDate: string | null;
  createdAt: string;
};

export type NoteMini = {
  id: string;
  title: string | null;
  isPinned: boolean;
  updatedAt: string;
};

export type DashboardData = {
  stats: {
    totalTasks: number;
    pendingTasks: number;
    overdueTasks: number;
    dueTodayTasks: number;

    notesCount: number;
    pinnedNotesCount: number;
  };

  tasks: {
    overdue: Taskmini[];
    dueToday: Taskmini[];
    upcoming: Taskmini[]; // next 7 days
    recentTask: Taskmini[]; // latest created
  };

  notes: {
    pinned: NoteMini[];
    recentNotes: NoteMini[];
  };
};
