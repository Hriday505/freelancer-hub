import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { AuthOptions } from "@/lib/auth";
import { createEventSchema, UpdateEventSchema } from "@/lib/events/schema";

export async function GET() {
  /*  NextAuth checks cookies → returns session or null (if user loggin then get the session)*/
  const session = await getServerSession(AuthOptions);

  /*if user session  not found give authentiation error*/
  if (!session?.user) {
    return NextResponse.json(
      { success: false, message: "unauthorized" },
      { status: 401 },
    );
  }

  /*added id to session.user via NextAuth callbacks*/
  const userId = await (session.user as any).id;

  /*current date*/
  const now = new Date();

  /*current date of the starting of next 7 days*/
  const next7 = new Date(now);

  /*date incretaed by 7*/
  next7.setDate(next7.getDate() + 7);

  /*prisma query for find events*/
  const events = await prisma.event.findMany({
    where: { userId, startTime: { gte: now, lte: next7 } },
    orderBy: { startTime: "asc" },
  });

  /*if succes then return event*/
  return NextResponse.json({ sucess: true, events });
}

export async function POST(req: Request) {
  /*  NextAuth checks cookies → returns session or null (if user loggin then get the session)*/
  const session = await getServerSession(AuthOptions);

  /*if user session  not found give authentiation error*/
  if (!session?.user) {
    return NextResponse.json(
      { success: false, message: "unauthorize" },
      { status: 401 },
    );
  }

  /*added id to session.user via NextAuth callbacks*/
  const userId = await (session.user as any).id;

  /*post data into event table*/
  try {
    /* request from client*/
    const res = await req.json();
    /*zod validation*/
    const data = createEventSchema.parse(res);
    /*prisma query for create event*/
    const event = await prisma.event.create({
      data: {
        ...data,
        userId,
        startTime: new Date(data.startTime),
        endTime: data.endTime ? new Date(data.endTime) : null,
      },
    });

    return NextResponse.json({ success: true, event });
    /*if any error occure then return error*/
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error },
      { status: 500 },
    );
  }
}
