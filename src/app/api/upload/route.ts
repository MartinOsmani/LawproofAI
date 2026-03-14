import { NextRequest, NextResponse } from "next/server";
import mammoth from "mammoth";
import pdfParse from "pdf-parse";
import type { Source, SourceCategory } from "@/lib/types";

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const file = formData.get("file") as File | null;

  if (!file) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const filename = file.name;
  let content: string;

  try {
    if (filename.endsWith(".pdf")) {
      const data = await pdfParse(buffer);
      content = data.text;
    } else if (filename.endsWith(".docx")) {
      const result = await mammoth.extractRawText({ buffer });
      content = result.value;
    } else if (filename.endsWith(".txt")) {
      content = buffer.toString("utf-8");
    } else {
      return NextResponse.json(
        { error: "Unsupported file type. Upload PDF, DOCX, or TXT files." },
        { status: 400 }
      );
    }
  } catch {
    return NextResponse.json(
      { error: "Failed to extract text from uploaded file" },
      { status: 500 }
    );
  }

  content = content.replace(/\r\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();

  const id = `uploaded-${Date.now()}`;
  const source: Source = {
    id,
    name: filename.replace(/\.[^.]+$/, ""),
    filename,
    category: "supporting-evidence" as SourceCategory,
    categoryLabel: "Uploaded Document",
    content,
  };

  return NextResponse.json({ source });
}
