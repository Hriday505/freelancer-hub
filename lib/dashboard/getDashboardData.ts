//lib/dashboard/getDashboardData.ts

import prisma from "@/lib/prisma";
import { satrtOfDay, addDays } from "./date";
import { Taskmini, NoteMini, DashboardData } from "./types";
import { promises } from "dns";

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
}

//3 run list queries(for section)
