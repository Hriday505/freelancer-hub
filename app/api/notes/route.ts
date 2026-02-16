//app/api/notes/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { AuthOptions } from "@/lib/auth";
import {
  CreateNotesSchema,
  UpdateNotesSchema,
  ListNotesQuerySchema,
} from "@/lib/validators/note";

//helper: return user id safely
async function RequiredUserId() {
  {
    /*take session from auth.ts*/
  }
  const session = await getServerSession(AuthOptions);

  {
    /* if session has no user*/
  }

  if (!session?.user) {
    return {
      ok: false as const,
      res: NextResponse.json(
        { success: false, message: "unauthorize" },
        { status: 401 },
      ),
    };
  }

  {
    /*if session has userid */
  }
  const userId = ((session.user as any).id as string) || undefined;

  {
    /*if session has no userid */
  }

  if (!userId) {
    return {
      ok: false as const,
      res: NextResponse.json(
        {
          success: false,
          message: "session is missing",
        },
        { status: 401 },
      ),
    };
  }

  // return NextResponse.json({ res: true, UserId });

  return { ok: true as const, userId };
}

/**
 * POST /api/notes
 */
export async function POST(req: Request) {
  // 1. auth must be logged in
  const auth = await RequiredUserId();

  if (!auth.ok) return auth.res;

  const { userId } = auth;

  try {
    //2 parse json body
    const json = await req.json();

    // 3) Validate & normalize input (never trust client)
    const parsed = CreateNotesSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        {
          sucess: false,
          message: "validation failed",
          errors: parsed.error.flatten(),
        },
        { status: 400 },
      );
    }
    const data = parsed.data;

    // 4) Create note. userId ALWAYS comes from session (not client).
    const note = await prisma.note.create({
      data: {
        userId,
        title: data.title ?? null,
        content: data.content,
        isPinned: data.isPinned ?? false,
        tags: data.tags?.trim() ? data.tags.trim() : null,
      },
    });

    // 5) Return created resource
    return NextResponse.json({ success: true, note }, { status: 201 });
  } catch (error: any) {
    // If req.json() fails (invalid JSON), it will land here.
    console.error("POST /notes error:", error);
    return NextResponse.json(
      { success: false, message: error?.message || "server error" },
      { status: 500 },
    );
  }
}

/**
 *   GET /api/notes?search=&pinned=&tag=&sort=
 */

export async function GET(req: Request) {
  // fethc userid from session
  const auth = await RequiredUserId();

  //is user exists
  if (!auth.ok) return auth.res;

  //take user is
  const { userId } = auth;

  try {
    // store parsed exaxt query params
    const { searchParams } = new URL(req.url);

    // parsed and check is the query exist or not
    const parsed = ListNotesQuerySchema.safeParse({
      search: searchParams.get("search") ?? undefined,
      tag: (searchParams.get("tag") as any) ?? undefined,
      pinned: searchParams.get("pinned") ?? undefined,
      sort: (searchParams.get("sort") as any) ?? undefined,
    });

    // return erro is query not exist
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: "invalid query," },
        { status: 400 },
      );
    }

    // take svalue out of objct and give  default value if some are miisgin values
    const { search, tag, pinned = "all", sort = "updated_desc" } = parsed.data;

    const where: any = {
      userId, //user can se only his notes//
    };

    // find pinned all notes
    if (pinned !== "all") {
      where.isPinned = pinned === "true";
    }

    // help finding tags
    if (tag && tag.trim()) {
      where.tags = {
        contains: tag.trim(),
        // mode: "insensitive",
      };
    }

    //help search by title or conetent of thae noted
    if (search && search.trim()) {
      where.OR = [
        { title: { contains: search.trim() } },
        { content: { contains: search.trim() } },
      ];
    }

    //helping find odreby notes
    const orderBy =
      sort === "created_desc"
        ? [{ createdAt: "desc" as const }]
        : [{ isPinned: "desc" as const }, { updatedAt: "desc" as const }];

    // find all noted orderby for a user
    const notes = await prisma.note.findMany({
      where,
      orderBy,
    });

    // return notes if success
    return NextResponse.json({ success: true, notes });
  } catch (err: any) {
    console.log(err);
    // return erro if there is a server error
    return NextResponse.json(
      { success: false, message: "serve error" },
      { status: 500 },
    );
  }
}

/**
 * PATCH /api/notes
 * Ownership-safe update
 */

export async function PATCH(req: Request) {
  const auth = await RequiredUserId();

  if (!auth.ok) return auth.res;

  const { userId } = auth;

  try {
    const json = await req.json();
    const data = UpdateNotesSchema.parse(json);

    // ownership check
    const exists = await prisma.note.findFirst({
      where: { id: data.id, userId },
      select: { id: true },
    });

    if (!exists) {
      return NextResponse.json(
        { success: false, message: "note not found" },
        { status: 404 },
      );
    }

    const note = await prisma.note.update({
      where: { id: data.id },

      data: {
        title: data.title === undefined ? undefined : data.title,
        content: data.content === undefined ? undefined : data.content,
        isPinned: data.isPinned === undefined ? undefined : data.isPinned,
        tags:
          data.tags === undefined
            ? undefined
            : data.tags?.trim()
              ? data.tags.trim()
              : null,
      },
    });

    return NextResponse.json({ success: true, note }, { status: 200 });
  } catch (err: any) {
    console.log(err);

    return NextResponse.json(
      { success: false, message: err?.message || "update failed" },
      { status: 400 },
    );
  }
}

/**
 * DELETE /api/notes
 * Ownership-safe delete
 */

export async function DELETE(req: Request) {
  const auth = await RequiredUserId();

  if (!auth.ok) return auth.res;

  const { userId } = auth;

  try {
    const { id } = await req.json();

    if (!id || typeof id !== "string") {
      return NextResponse.json(
        { success: false, message: "id required" },
        { status: 400 },
      );
    }

    //ownership check //

    const exists = await prisma.note.findFirst({
      where: { id, userId },
      select: { id: true },
    });

    if (!exists) {
      return NextResponse.json(
        { success: false, message: "note not found" },
        { status: 404 },
      );
    }

    const Delete = await prisma.note.delete({ where: { id } });

    return NextResponse.json({ success: true, Delete }, { status: 200 });
  } catch (err: any) {
    console.log(err);

    return NextResponse.json(
      { success: false, message: err?.message || "delete failed" },
      { status: 500 },
    );
  }
}
