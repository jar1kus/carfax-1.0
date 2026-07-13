import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const reportId = searchParams.get("reportId") ?? "demo-report";

  const content = `PDF export placeholder for report: ${reportId}\n\nThis project includes the API contract for PDF export. Integrate react-pdf or a headless browser renderer for production PDF generation.`;

  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": `attachment; filename="report-${reportId}.txt"`,
    },
  });
}
