import fs from "fs";
import path from "path";
import type { Source } from "./types";

const SOURCES_FILE = path.join(process.cwd(), "src", "data", "sources.json");

export function getAllSources(): Source[] {
  const raw = fs.readFileSync(SOURCES_FILE, "utf-8");
  return JSON.parse(raw) as Source[];
}

export function getSourcesByIds(ids: string[]): Source[] {
  return getAllSources().filter((s) => ids.includes(s.id));
}

export function getSourceMetadata(): Omit<Source, "content">[] {
  return getAllSources().map(({ content: _, ...rest }) => rest);
}

export function getClientIntakeContent(): string {
  const source = getAllSources().find((s) => s.id === "client-intake-note");
  return source?.content ?? "";
}
