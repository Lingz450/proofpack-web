import fs from "node:fs/promises";
import type { DocumentCategory } from "@prisma/client";

export type DocumentAnalysisResult = {
  text?: string;
  categoryGuess?: DocumentCategory;
  issuerGuess?: string;
  issuedDate?: Date;
  validUntil?: Date;
  amounts?: number[];
};

function normalize(input: string) {
  return input.toLowerCase();
}

function guessCategory(
  combinedText: string,
): DocumentCategory | undefined {
  const text = normalize(combinedText);

  if (
    /payslip|pay slip|salary advice|payroll/.test(text)
  ) {
    return "PAYSLIP";
  }

  if (
    /statement of account|bank statement|account statement/.test(text)
  ) {
    return "BANK_STATEMENT";
  }

  if (
    /employment letter|offer of employment|appointment letter|offer letter/.test(
      text,
    )
  ) {
    return "EMPLOYMENT_LETTER";
  }

  if (/tax clearance|tax certificate|firs|withholding tax/.test(text)) {
    return "TAX_DOCUMENT";
  }

  if (/degree certificate|bsc|msc|ssce|waec|ond|hnd|diploma/.test(text)) {
    return "SCHOOL_CERTIFICATE";
  }

  if (
    /passport|nin slip|national id|driver'?s licence|drivers license/.test(
      text,
    )
  ) {
    return "IDENTITY_DOCUMENT";
  }

  if (
    /utility bill|electric bill|electricity bill|ikeja electric|eko disco|water bill|dstv|gotv/.test(
      text,
    )
  ) {
    return "UTILITY_BILL";
  }

  if (
    /cac|corporate affairs commission|rc:|bn:|certificate of incorporation/.test(
      text,
    )
  ) {
    return "BUSINESS_REGISTRATION";
  }

  if (/reference letter|guarantor|to whom it may concern/.test(text)) {
    return "REFERENCE_LETTER";
  }

  if (/receipt|invoice|payment voucher/.test(text)) {
    return "RECEIPT";
  }

  return undefined;
}

function guessIssuer(combinedText: string): string | undefined {
  const text = normalize(combinedText);

  const banks = [
    "guaranty trust bank",
    "gtbank",
    "gtco",
    "zenith bank",
    "access bank",
    "accessdiamond",
    "first bank",
    "fidelity bank",
    "union bank",
    "stanbic ibtc",
    "uba",
    "keystone bank",
    "polaris bank",
    "fcmb",
  ];

  for (const bank of banks) {
    if (text.includes(bank)) {
      return bank;
    }
  }

  const genericMatches =
    /university of [a-z ]+|polytechnic|college of [a-z ]+|embassy of [a-z ]+/i.exec(
      combinedText,
    );

  if (genericMatches) {
    return genericMatches[0];
  }

  return undefined;
}

function extractDates(rawText: string): Date[] {
  const dates: Date[] = [];
  const text = rawText;

  const patterns: RegExp[] = [
    /\b(20\d{2}|19\d{2})[-/.](0?[1-9]|1[0-2])[-/.](0?[1-9]|[12]\d|3[01])\b/g,
    /\b(0?[1-9]|[12]\d|3[01])[-/](0?[1-9]|1[0-2])[-/](20\d{2}|19\d{2})\b/g,
  ];

  for (const pattern of patterns) {
    let match: RegExpExecArray | null;
    // eslint-disable-next-line no-cond-assign
    while ((match = pattern.exec(text)) !== null) {
      const { 0: full } = match;
      let parts = full.split(/[-/.]/).map((p) => parseInt(p, 10));
      let day: number;
      let month: number;
      let year: number;

      if (parts[0] > 1900) {
        [year, month, day] = parts;
      } else {
        [day, month, year] = parts;
      }

      if (!Number.isFinite(day) || !Number.isFinite(month) || !Number.isFinite(year)) {
        continue;
      }

      const jsDate = new Date(year, month - 1, day);
      if (!Number.isNaN(jsDate.getTime())) {
        dates.push(jsDate);
      }
    }
  }

  return dates;
}

function extractAmounts(rawText: string): number[] {
  const amounts: number[] = [];
  const amountPattern =
    /\b(?:₦|ngn|\$|usd|eur|€|£)?\s?(\d{1,3}(?:,\d{3})*(?:\.\d{1,2})?|\d+(?:\.\d{1,2})?)\b/gi;

  let match: RegExpExecArray | null;
  // eslint-disable-next-line no-cond-assign
  while ((match = amountPattern.exec(rawText)) !== null) {
    const raw = match[1].replace(/,/g, "");
    const value = Number.parseFloat(raw);
    if (!Number.isNaN(value)) {
      amounts.push(value);
    }
  }

  return amounts;
}

export async function analyzeDocument(
  absolutePath: string,
  opts: { mimeType: string; originalFilename: string },
): Promise<DocumentAnalysisResult> {
  const { mimeType, originalFilename } = opts;

  let text = "";

  try {
    if (
      mimeType === "application/pdf" ||
      originalFilename.toLowerCase().endsWith(".pdf")
    ) {
      const buffer = await fs.readFile(absolutePath);
      const pdfModule = await import("pdf-parse");
      const pdfParse =
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (pdfModule as any).default ?? pdfModule;
      const result = await pdfParse(buffer);
      text = result.text ?? "";
    } else if (mimeType.startsWith("image/")) {
      const tesseractModule = await import("tesseract.js");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const Tesseract = (tesseractModule as any).default ?? tesseractModule;
      const result = await Tesseract.recognize(absolutePath, "eng", {
        logger: () => {},
      });
      text = result.data.text ?? "";
    }
  } catch {
    text = "";
  }

  const combined = `${originalFilename}\n${text}`;

  const categoryGuess = guessCategory(combined);
  const issuerGuess = guessIssuer(combined);
  const dates = extractDates(text);

  let issuedDate: Date | undefined;
  let validUntil: Date | undefined;

  if (dates.length > 0) {
    dates.sort((a, b) => a.getTime() - b.getTime());
    issuedDate = dates[0];
    validUntil = dates[dates.length - 1];
  }

  const amounts = extractAmounts(text);

  return {
    text: text || undefined,
    categoryGuess,
    issuerGuess,
    issuedDate,
    validUntil,
    amounts,
  };
}

