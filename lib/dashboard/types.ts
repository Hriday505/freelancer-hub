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
  inPinned: boolean;
  updatedAt: string;
};

export type DashboardData = {
  stats: {
    totalTasks: number;
    pendingTasks: number;
    oevrdueTasks: number;
    dueTodayTasks: number;

    notesCount: number;
    pinnedNotesCount: number;
  };

  tasks: {
    overdue: Taskmini[];
    dueToday: Taskmini[];
    upcoming: Taskmini[]; // next 7 days
    recent: Taskmini[]; // latest created
  };

  notes: {
    pinned: NoteMini[];
    recent: NoteMini[];
  };
};
