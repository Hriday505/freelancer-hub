import { getServerSession } from "next-auth";
import { AuthOptions } from "@/lib/auth";
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { z } from "zod";

const createTaskSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  status: z.string().min(1),
  userId: z.string().min(1),
  createdAt: z.string().optional(),
  dueDate: z.string().optional(), // <- change from z.date() to z.string()
  // TEMPORARY: we'll replace with session-based userId
});

const updateTaskSchema = z.object({
  id: z.string().min(1),
  status: z
    .enum(["new", "completed", "pending", "done"])
    .or(z.string())
    .optional(),
  title: z.string().optional(),
  description: z.string().optional(),
});

/*Get call to show data in DB*/
export async function GET(req: Request) {
  // 1) Read session from cookie (server-side)
  const session = await getServerSession(AuthOptions);

  /*route protection*/
  // 1) Read session from cookie (server-side)
  if (!session?.user?.id) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 },
    );
  }

  // 3) Extract userId from session (NOT from client)
  const userId = (session.user as any).id;

  // 4) Read filters from URL
  try {
    const url = new URL(req.url);
    const search = url.searchParams.get("search")?.trim() || "";
    const status = url.searchParams.get("status") || "all";
    const sortBy = url.searchParams.get("sortBy");

    const order: any = {};
    if (sortBy === "dueDateAsc") order.dueDate = "asc";
    if (sortBy === "dueDateDesc") order.dueDate = "desc";
    if (sortBy === "createdAtAsc") order.createdAt = "asc";
    if (sortBy === "createdAtDesc") order.createdAt = "desc";

    const where: any = { userId };

    if (search.trim() !== "") {
      where.title = { contains: search };
    }

    if (status !== "all") {
      where.status = status;
    }

    // 4) Read filters from URL
    const tasks = await prisma.task.findMany({ where, orderBy: order });
    return NextResponse.json({ success: true, tasks });
  } catch (err: unknown) {
    console.error(err);
    return NextResponse.json(
      { success: false, err: "Server error", details: err },
      { status: 500 },
    );
  }
}

/*Delete call to show data in DB*/

export async function DELETE(req: Request) {
  const session = await getServerSession(AuthOptions);

  if (!session?.user?.id) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 },
    );
  }

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { success: false, err: "ID is required" },
        { status: 400 },
      );
    }

    const deleteTask = await prisma.task.delete({
      where: { id, userId: session.user.id },
    });

    return NextResponse.json(
      { success: true, message: deleteTask },
      { status: 200 },
    );
  } catch (err: unknown) {
    return NextResponse.json(
      { success: false, err: "Invalid request", details: err },
      { status: 404 },
    );
  }
}

/*Post call to show store in DB*/
export async function POST(req: Request) {
  const session = await getServerSession(AuthOptions);

  if (!session?.user?.id) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 },
    );
  }

  try {
    const json = await req.json();
    const data = createTaskSchema.parse(json);

    const task = await prisma.task.create({
      data: {
        title: data.title,
        description: data.description || "",
        userId: session.user.id,
        status: data.status,
        dueDate: data.dueDate ? new Date(data.dueDate) : null,
      },
    });

    return NextResponse.json({ success: true, task });
  } catch (err: unknown) {
    return NextResponse.json(
      { success: false, err: "Invalid request", details: err },
      { status: 400 },
    );
  }
}

/*Post call to show store in DB*/

export async function PATCH(req: Request) {
  const session = await getServerSession(AuthOptions);

  if (!session?.user?.id) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 },
    );
  }

  try {
    const json = await req.json();
    const data = updateTaskSchema.parse(json);
    const { id, title, description, status } = data;

    if (!id) {
      return NextResponse.json(
        { success: false, message: "Task ID is required" },
        { status: 400 },
      );
    }

    const task = await prisma.task.update({
      where: { id, userId: session.user.id },
      data: {
        title: title,
        description: description,
        status: status,
      },
    });

    return NextResponse.json({ success: true, task });
  } catch (err: unknown) {
    return NextResponse.json(
      { success: false, err: "Invalid request", details: err },
      { status: 400 },
    );
  }
}
