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
}
