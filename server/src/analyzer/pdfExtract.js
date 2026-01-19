import fs from "fs";
import pdf from "pdf-parse";

export default async function extractText(filePath) {
  try {
    const data = fs.readFileSync(filePath);
    const pdfData = await pdf(data);
    return pdfData.text || "";
  } catch (err) {
    console.error("PDF extract error:", err);
    return "";
  }
}
