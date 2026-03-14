import jsPDF from "jspdf";
import type { Memo, CitedText } from "./types";

const MARGIN_LEFT = 20;
const MARGIN_RIGHT = 20;
const PAGE_WIDTH = 210; // A4
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_LEFT - MARGIN_RIGHT;
const LINE_HEIGHT = 5.5;

export function exportMemoPdf(memo: Memo): void {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  let y = 20;

  function checkPage(needed: number) {
    if (y + needed > 275) {
      doc.addPage();
      y = 20;
    }
  }

  function addTitle(text: string) {
    checkPage(12);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text(text.toUpperCase(), MARGIN_LEFT, y);
    y += 7;
  }

  function addText(text: string, indent = 0) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(40, 40, 40);
    const lines = doc.splitTextToSize(text, CONTENT_WIDTH - indent);
    for (const line of lines) {
      checkPage(LINE_HEIGHT);
      doc.text(line, MARGIN_LEFT + indent, y);
      y += LINE_HEIGHT;
    }
  }

  function addBullet(text: string, bullet = "\u2022") {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(40, 40, 40);
    const lines = doc.splitTextToSize(text, CONTENT_WIDTH - 8);
    checkPage(LINE_HEIGHT);
    doc.text(bullet, MARGIN_LEFT + 2, y);
    for (let i = 0; i < lines.length; i++) {
      if (i > 0) checkPage(LINE_HEIGHT);
      doc.text(lines[i], MARGIN_LEFT + 8, y);
      y += LINE_HEIGHT;
    }
  }

  function addCitedBlock(item: CitedText) {
    // Amber left border
    checkPage(10);
    const startY = y;
    addText(item.text, 4);
    if (item.citations?.length) {
      for (const c of item.citations) {
        const cite = `[${c.sourceName}${c.section ? " — " + c.section : ""}]`;
        doc.setFont("helvetica", "italic");
        doc.setFontSize(8);
        doc.setTextColor(140, 100, 20);
        const citeLines = doc.splitTextToSize(cite, CONTENT_WIDTH - 8);
        for (const line of citeLines) {
          checkPage(LINE_HEIGHT);
          doc.text(line, MARGIN_LEFT + 4, y);
          y += 4.5;
        }
      }
    }
    // Draw amber bar
    doc.setDrawColor(245, 158, 11);
    doc.setLineWidth(0.8);
    doc.line(MARGIN_LEFT + 1, startY - 3, MARGIN_LEFT + 1, Math.min(y, 280));
    y += 2;
  }

  function addSpacer(h = 4) {
    y += h;
  }

  // ─── Header ──────────────────────────────────────────────

  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.setTextColor(30, 58, 95);
  doc.text("LAWPROOF", MARGIN_LEFT, y);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(120, 120, 120);
  doc.text("Source-Bound Legal Drafting", MARGIN_LEFT + 42, y);
  y += 4;
  doc.setDrawColor(30, 58, 95);
  doc.setLineWidth(0.5);
  doc.line(MARGIN_LEFT, y, PAGE_WIDTH - MARGIN_RIGHT, y);
  y += 8;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.setTextColor(30, 30, 30);
  doc.text("Internal Assessment Memo", MARGIN_LEFT, y);
  y += 5;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(100, 100, 100);
  doc.text("Standard Visitor Visa — AI-Assisted Draft", MARGIN_LEFT, y);
  y += 3;
  doc.text(`Generated: ${new Date().toLocaleDateString("en-GB")}`, MARGIN_LEFT, y);
  y += 10;

  // ─── 1. Issue ────────────────────────────────────────────

  addTitle("1. Issue");
  addText(memo.issue);
  addSpacer();

  // ─── 2. Client Details ──────────────────────────────────

  addTitle("2. Client / Applicant Details");
  for (const [key, value] of Object.entries(memo.clientDetails)) {
    const label = key.replace(/([A-Z])/g, " $1").trim();
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    checkPage(LINE_HEIGHT);
    doc.text(`${label}:`, MARGIN_LEFT + 2, y);
    doc.setTextColor(40, 40, 40);
    doc.setFont("helvetica", "bold");
    doc.text(String(value), MARGIN_LEFT + 52, y);
    y += LINE_HEIGHT;
  }
  addSpacer();

  // ─── 3. Facts Provided ──────────────────────────────────

  addTitle("3. Facts Provided");
  for (const fact of memo.factsProvided) {
    addBullet(fact);
  }
  addSpacer();

  // ─── 4. Approved Sources ────────────────────────────────

  addTitle("4. Approved Sources Reviewed");
  for (const source of memo.approvedSourcesReviewed) {
    addBullet(source);
  }
  addSpacer();

  // ─── 5. Rules and Guidance ──────────────────────────────

  addTitle("5. Relevant Rules and Guidance");
  for (const item of memo.relevantRulesAndGuidance) {
    addCitedBlock(item);
  }
  addSpacer();

  // ─── 6. Evidence Documents ──────────────────────────────

  addTitle("6. Evidence / Documents Provided");
  for (const doc2 of memo.evidenceDocumentsProvided) {
    addBullet(doc2, "\u2713");
  }
  addSpacer();

  // ─── 7. Preliminary Assessment ──────────────────────────

  addTitle("7. Preliminary Assessment");

  const assessmentSections = [
    { label: "A. Purpose of Visit", data: memo.preliminaryAssessment.purposeOfVisit },
    { label: "B. Intention to Leave the UK", data: memo.preliminaryAssessment.intentionToLeave },
    { label: "C. Maintenance and Accommodation", data: memo.preliminaryAssessment.maintenanceAndAccommodation },
    { label: "D. Document Sufficiency", data: memo.preliminaryAssessment.documentSufficiency },
  ];

  for (const section of assessmentSections) {
    checkPage(10);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(60, 60, 60);
    doc.text(section.label, MARGIN_LEFT + 2, y);
    y += 6;
    addCitedBlock(section.data);
  }
  addSpacer();

  // ─── 8. Missing Evidence ────────────────────────────────

  if (memo.missingEvidenceRisks.length > 0) {
    addTitle("8. Missing Evidence / Risks");
    for (const risk of memo.missingEvidenceRisks) {
      checkPage(LINE_HEIGHT + 2);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.setTextColor(180, 40, 40);
      const lines = doc.splitTextToSize(`! ${risk}`, CONTENT_WIDTH - 4);
      for (const line of lines) {
        checkPage(LINE_HEIGHT);
        doc.text(line, MARGIN_LEFT + 2, y);
        y += LINE_HEIGHT;
      }
    }
    addSpacer();
  }

  // ─── 9. Conclusion ─────────────────────────────────────

  addTitle("9. Conclusion");
  addCitedBlock(memo.conclusion);
  addSpacer();

  // ─── 10. Next Steps ────────────────────────────────────

  addTitle("10. Next Steps");
  memo.nextSteps.forEach((step, i) => {
    addBullet(step, `${i + 1}.`);
  });
  addSpacer();

  // ─── Review Notice ─────────────────────────────────────

  checkPage(16);
  doc.setFillColor(255, 251, 235);
  doc.setDrawColor(245, 158, 11);
  doc.roundedRect(MARGIN_LEFT, y - 2, CONTENT_WIDTH, 14, 2, 2, "FD");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(140, 100, 20);
  const noticeLines = doc.splitTextToSize(memo.reviewNotice, CONTENT_WIDTH - 8);
  for (const line of noticeLines) {
    y += 4;
    doc.text(line, MARGIN_LEFT + 4, y);
  }

  // ─── Save ──────────────────────────────────────────────

  const clientName = memo.clientDetails.name?.replace(/\s+/g, "_") ?? "memo";
  doc.save(`Lawproof_Memo_${clientName}_${new Date().toISOString().slice(0, 10)}.pdf`);
}
