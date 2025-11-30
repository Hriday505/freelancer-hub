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
  try {
    const url = new URL(req.url);
    //for searching
    const search = url.searchParams.get("search")?.trim() || "";
    //for status
    const status = url.searchParams.get("status") || "all";
    //for sorting
    const sortBy = url.searchParams.get("sortBy");

    //logic for sorting by date asc or desc
    const order: any = {};
    if (sortBy === "dueDateAsc") order.dueDate = "asc";
    if (sortBy === "dueDateDesc") order.dueDate = "desc";
    if (sortBy === "createdAtAsc") order.createdAt = "asc";
    if (sortBy === "createdAtDesc") order.createdAt = "desc";

    const where: any = {};

    // Only filter title if search is not empty
    if (search.trim() !== "") {
      where.title = search;
    }

    // Only filter status if it's not 'all'
    if (status !== "all") {
      where.status = status;
    }
    // console.log({ search, where });

    const tasks = await prisma.task.findMany({ where, orderBy: order });
    return NextResponse.json({ success: true, tasks });
  } catch (err: unknown) {
    console.error(err);
    return NextResponse.json(
      { success: false, err: "Server error", details: err },
      { status: 500 }
    );
  }
}

/*Delete call to show data in DB*/

export async function DELETE(req: Request) {
  try {
    const { id } = await req.json();

    const deleteTask = await prisma.task.delete({
      where: { id },
    });

    return NextResponse.json(
      { success: true, message: deleteTask },
      { status: 200 }
    );
  } catch (err: unknown) {
    return NextResponse.json(
      { success: false, err: "Invalid request", details: err },
      { status: 404 }
    );
  }
}

/*Post call to show store in DB*/
export async function POST(req: Request) {
  try {
    const json = await req.json();
    const data = createTaskSchema.parse(json);

    const task = await prisma.task.create({
      data: {
        title: data.title,
        description: data.description || "",
        userId: "cmgpn49k00000vdks3x3xwvjl",
        status: data.status, // default value
        dueDate: data.dueDate ? new Date(data.dueDate) : null,
        // createdAt: data.createdAt ? new Date(data.createdAt) : null,
      },
    });

    return NextResponse.json({ success: true, task });
  } catch (err: unknown) {
    return NextResponse.json(
      { success: false, err: "Invalid request", details: err },
      { status: 400 }
    );
  }
}

/*Post call to show store in DB*/

export async function PATCH(req: Request) {
  try {
    const json = await req.json();
    const data = updateTaskSchema.parse(json);
    const { id, title, description, status } = data;

    // Update validation
    if (!id) {
      return NextResponse.json(
        { success: false, message: "Task ID is required" },
        { status: 400 }
      );
    }

    const task = await prisma.task.update({
      where: { id },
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
      { status: 400 }
    );
  }
}
