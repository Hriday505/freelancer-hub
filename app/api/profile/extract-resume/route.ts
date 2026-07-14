import { getCurrentUser } from "@/lib/auth/current-user";
import { NextResponse } from "next/server";
import { PDFParse } from "pdf-parse";

export const runtime = "nodejs";

const ALLOWED_TYPES = ["application/pdf"];

const MAX_SIZE = 5 * 1024 * 1024; // 5MB
const MIN_TEXT_LENGTH = 100;

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "You must be logged in to upload a resume" },
        { status: 401 }
      );
    }

    const formData = await request.formData();
    const resume = formData.get("resume");

    if (!(resume instanceof File) || resume.size === 0) {
      return NextResponse.json(
        { success: false, message: "Please upload a valid resume PDF  " },
        { status: 400 }
      );
    }

    if (!ALLOWED_TYPES.includes(resume.type)) {
      return NextResponse.json(
        { success: false, message: "Only PDF files are allowed" },
        { status: 400 }
      );
    }

    if (resume.size > MAX_SIZE) {
      return NextResponse.json(
        { success: false, message: "Max file size exceeded: 5MB" },
        { status: 400 }
      );
    }

    const bytes = await resume.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const parser = new PDFParse({ data: buffer });
    const pdfData = await parser.getText();
    await parser.destroy();

    const cleanText = pdfData.text.trim();

    if (cleanText.length < MIN_TEXT_LENGTH) {
      return NextResponse.json(
        {
          success: false,
          message: "Could not extract readable text from this PDF",
        },
        { status: 422 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Resume extracted successfully",
        resumeText: cleanText,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("PDF parsing error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to parse PDF" },
      { status: 500 }
    );
  }
}
