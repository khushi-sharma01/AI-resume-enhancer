import * as mammoth from "mammoth";
function cleanText(input: string): string {
  return input.replace(/\r\n/g, "\n").replace(/\s+\n/g, "\n").trim();
}

// ...existing code...
type PdfParse = (buf: Buffer) => Promise<{ text: string }>;
type PdfParseModule = { default?: PdfParse } | PdfParse;

export async function parseResume(buffer: ArrayBuffer, filename: string): Promise<string> {
  const fileBuffer = Buffer.from(buffer);
  const lowerName = filename.toLowerCase();

  try {
    if (lowerName.endsWith(".pdf")) {
      // --- PDF Resume Parsing (lazy load to avoid pdf.js DOM deps when processing DOCX) ---
      const pdfModule = (await import("pdf-parse")) as PdfParseModule;

      let pdf: PdfParse;
      if (typeof pdfModule === "function") {
        pdf = pdfModule as PdfParse;
      } else if (pdfModule.default) {
        pdf = pdfModule.default;
      } else {
        throw new Error("Unexpected pdf-parse module shape");
      }
      const data = await pdf(fileBuffer);
      return cleanText(data.text);
    } else if (lowerName.endsWith(".docx")) {
      // --- DOCX Resume Parsing ---
      const result = await mammoth.extractRawText({ buffer: fileBuffer });
      return cleanText(result.value);
    } else if (lowerName.endsWith(".txt")) {
      // --- TXT fallback ---
      return cleanText(fileBuffer.toString("utf-8"));
    } else {
      throw new Error("Unsupported file type. Only PDF, DOCX, and TXT are supported.");
    }
  } catch (err: unknown) {
    console.error("❌ Error parsing resume:", err);
    throw new Error("Failed to parse resume file. Please upload a valid PDF or DOCX file.");
  }
}
// ...existing code...