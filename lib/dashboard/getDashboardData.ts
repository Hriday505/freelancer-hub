//lib/dashboard/getDashboardData.ts

import prisma from "@/lib/prisma";
import { satrtOfDay, addDays } from "./date";
import { Taskmini, NoteMini, DashboardData } from "./types";

export async function getDashboardDate(userId: string): Promise<DashboardData> {
  // time Boundaries

  const now = new Date();
  const todayStart = satrtOfDay(now);
  const tommorrowStart = addDays(todayStart, 1);
  const next7Start = tommorrowStart; // start from tomorrow
  const next7End = addDays(next7Start, 8); //today + 8 (tommorow...+7)

  //* ownership condition(security):
  // every query must includer where:{userId}
  //that what prevent user frome seeing others data*//
  //2 run COUNT queries for stats (fats for stat cards)

  const [
    totalTasks,
    pendingTasks,
    overdueTasks,
    dueTodayTasks,
    notesCount,
    pinnedNotesCount,
  ] = await Promise.all([
    prisma.task.count({ where: { userId } }),
    prisma.task.count({ where: { userId, status: { not: "done" } } }),
    prisma.task.count({
      where: { userId, status: { not: "done" }, dueDate: { lt: todayStart } }, // due date is before today => overdue
    }),
    prisma.task.count({
      where: {
        userId,
        status: { not: "done" },
        dueDate: { lt: tommorrowStart },
      },
    }), //today range

    prisma.note.count({ where: { userId } }),
    prisma.note.count({ where: { userId, isPinned: true } }),
  ]);

  /*List of queries*/

  const [
    overdueList,
    dueTodayList,
    upcomingTaskList,
    recentTaskList,
    pinnedNotesList,
    recetNotesList,
  ] = await Promise.all([
    prisma.task.findMany({
      where: { userId, status: { not: "done" }, dueDate: { lt: todayStart } },
      orderBy: [{ dueDate: "asc" }, { createdAt: "desc" }],
      take: 5,
      select: {
        id: true,
        title: true,
        status: true,
        dueDate: true,
        createdAt: true,
      },
    }),

    prisma.task.findMany({
      where: { userId, dueDate: { lt: tommorrowStart } },
      orderBy: [{ dueDate: "asc" }, { createdAt: "desc" }],
      take: 5,
      select: {
        id: true,
        title: true,
        status: true,
        dueDate: true,
        createdAt: true,
      },
    }),

    prisma.task.findMany({
      where: {
        userId,
        status: { not: "done" },
        dueDate: { gte: next7Start, lt: next7End },
      },
      orderBy: [{ dueDate: "asc" }],
      take: 8,
    }),

    prisma.task.findMany({
      where: { userId },
      orderBy: { dueDate: "desc" },
      take: 5,
      select: {
        id: true,
        title: true,
        status: true,
        dueDate: true,
        createdAt: true,
      },
    }),

    prisma.note.findMany({
      where: { userId, isPinned: true },
      orderBy: { updatedAt: "desc" },
      take: 3,
      select: { id: true, title: true, isPinned: true, updatedAt: true },
    }),

    prisma.note.findMany({
      where: { userId },
      orderBy: { updatedAt: "desc" },
      take: 5,
      select: {
        id: true,
        title: true,
        isPinned: true,
        updatedAt: true,
      },
    }),
  ]);

  //convere  task updated at to iso string//

  const taskmini = (t: any): Taskmini => ({
    id: t.id,
    title: t.title,
    status: t.status,
    dueDate: t.dueDate ? t.dueDate.toISOString() : null,
    createdAt: t.createdAt,
  });

  //convere  note updated at to iso string//
  const notesmini = (n: any): NoteMini => ({
    id: n.id,
    title: n.title,
    isPinned: n.isPinned,
    updatedAt: n.updatedAt ? n.updatedAt.toISOString() : null,
  });

  return {
    // return dahsboard object //
    stats: {
      totalTasks,
      pendingTasks,
      overdueTasks,
      dueTodayTasks,
      notesCount,
      pinnedNotesCount,
    },

    tasks: {
      overdue: overdueList.map(taskmini),
      dueToday: dueTodayList.map(taskmini),
      upcoming: upcomingTaskList.map(taskmini),
      recentTask: recentTaskList.map(taskmini),
    },

    notes: {
      pinned: pinnedNotesList.map(notesmini),
      recentNotes: recetNotesList.map(notesmini),
    },
  };
}

//3 run list queries(for section)
