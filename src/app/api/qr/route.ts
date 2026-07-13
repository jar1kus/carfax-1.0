import { NextResponse } from "next/server";
import QRCode from "qrcode";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const value = searchParams.get("value") ?? "https://example.com/report/demo-report";
  const dataUrl = await QRCode.toDataURL(value);
  return NextResponse.json({ dataUrl });
}
