//lib/dashboard/date.ts

import { date } from "zod";

{
  /* take start date */
}
export function satrtOfDay(d: Date) {
  const x = new Date(d);

  x.setHours(0, 0, 0, 0);

  return x;
}

{
  /* add day from start date*/
}
export function addDays(d: Date, days: number) {
  const x = new Date(d);

  x.setDate(x.getDate() + days);

  return x;
}
