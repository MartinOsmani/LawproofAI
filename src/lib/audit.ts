import fs from "fs";
import path from "path";
import type { AuditEntry } from "./types";

const AUDIT_FILE = path.join(process.cwd(), "src", "data", "audit-log.json");

function ensureFile() {
  if (!fs.existsSync(AUDIT_FILE)) {
    fs.writeFileSync(AUDIT_FILE, "[]");
  }
}

export function getAuditLog(): AuditEntry[] {
  ensureFile();
  const raw = fs.readFileSync(AUDIT_FILE, "utf-8");
  return JSON.parse(raw) as AuditEntry[];
}

export function addAuditEntry(entry: AuditEntry): void {
  const log = getAuditLog();
  log.unshift(entry);
  fs.writeFileSync(AUDIT_FILE, JSON.stringify(log, null, 2));
}

export function clearAuditLog(): void {
  fs.writeFileSync(AUDIT_FILE, "[]");
}
