import fs from "fs";
import path from "path";
import pdfParse from "pdf-parse";
import mammoth from "mammoth";
import type { Source, SourceCategory } from "../src/lib/types";

const SOURCES_DIR = path.join(process.cwd(), "sources");
const OUTPUT_FILE = path.join(process.cwd(), "src", "data", "sources.json");

interface SourceConfig {
  filename: string;
  dir: "official" | "firm";
  id: string;
  name: string;
  category: SourceCategory;
  categoryLabel: string;
}

const SOURCE_CONFIGS: SourceConfig[] = [
  {
    filename: "appendix-v-visitor.pdf",
    dir: "official",
    id: "appendix-v-visitor",
    name: "Appendix V - Immigration Rules for Visitors",
    category: "official-rule",
    categoryLabel: "Official Rule Source",
  },
  {
    filename: "visit-guidance.pdf",
    dir: "official",
    id: "visit-guidance",
    name: "Visit Guidance (Home Office)",
    category: "official-guidance",
    categoryLabel: "Official Guidance Source",
  },
  {
    filename: "supporting-documents-guide.pdf",
    dir: "official",
    id: "supporting-documents-guide",
    name: "Supporting Documents Guide",
    category: "supporting-evidence",
    categoryLabel: "Supporting Evidence Guidance",
  },
  {
    filename: "INTERNAL RESEARCH MEMO - VISITOR VISA ASSESSMENT.docx",
    dir: "firm",
    id: "internal-memo-template",
    name: "Internal Memo Template",
    category: "internal-template",
    categoryLabel: "Internal Memo Template",
  },
  {
    filename: "CLIENT INTAKE NOTE - STANDARD VISITOR (FICTIONAL DEMO FILE).docx",
    dir: "firm",
    id: "client-intake-note",
    name: "Client Intake Note (Fictional Demo)",
    category: "client-intake",
    categoryLabel: "Client Intake Note",
  },
];

async function extractPdf(filePath: string): Promise<string> {
  const buffer = fs.readFileSync(filePath);
  const data = await pdfParse(buffer);
  return data.text;
}

async function extractDocx(filePath: string): Promise<string> {
  const result = await mammoth.extractRawText({ path: filePath });
  return result.value;
}

async function main() {
  console.log("Extracting source documents...\n");

  const sources: Source[] = [];

  for (const config of SOURCE_CONFIGS) {
    const filePath = path.join(SOURCES_DIR, config.dir, config.filename);

    if (!fs.existsSync(filePath)) {
      console.warn(`  SKIP: ${config.filename} not found at ${filePath}`);
      continue;
    }

    console.log(`  Extracting: ${config.filename}`);

    let content: string;
    if (config.filename.endsWith(".pdf")) {
      content = await extractPdf(filePath);
    } else if (config.filename.endsWith(".docx")) {
      content = await extractDocx(filePath);
    } else {
      content = fs.readFileSync(filePath, "utf-8");
    }

    // Clean up extracted text
    content = content
      .replace(/\r\n/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();

    sources.push({
      id: config.id,
      name: config.name,
      filename: config.filename,
      category: config.category,
      categoryLabel: config.categoryLabel,
      content,
    });

    console.log(`    -> ${content.length} characters extracted`);
  }

  // Write output
  const outDir = path.dirname(OUTPUT_FILE);
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(sources, null, 2));
  console.log(`\nWrote ${sources.length} sources to ${OUTPUT_FILE}`);
}

main().catch((err) => {
  console.error("Extraction failed:", err);
  process.exit(1);
});
