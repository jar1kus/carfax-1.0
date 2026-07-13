import { NextResponse } from "next/server";
import { createHash } from "node:crypto";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { fetchVehicleData } from "@/lib/data-sources/vehicle";

export async function POST(request: Request) {
  const { query } = (await request.json()) as { query?: string };

  if (!query?.trim()) {
    return NextResponse.json({ error: "Query is required" }, { status: 400 });
  }

  const { report, sources } = await fetchVehicleData(query);
  const reportPayload = report as unknown as Prisma.InputJsonValue;
  const sourcePayload = sources as unknown as Prisma.InputJsonValue;
  const reportHash = createHash("sha256").update(`${report.query}:${JSON.stringify(report)}`).digest("hex");

  const created = await prisma.vehicleReport.upsert({
    where: { reportHash },
    update: {
      payload: reportPayload,
      sources: sourcePayload,
      riskLevel: report.riskLevel,
      riskScore: report.riskScore,
      status: sources.some((source) => source.status === "missing") ? "PARTIAL" : "COMPLETED",
    },
    create: {
      query: report.query,
      queryType: report.queryType,
      vin: report.vin,
      plate: report.plate,
      payload: reportPayload,
      sources: sourcePayload,
      riskLevel: report.riskLevel,
      riskScore: report.riskScore,
      status: sources.some((source) => source.status === "missing") ? "PARTIAL" : "COMPLETED",
      reportHash,
    },
  });

  return NextResponse.json({ id: created.id });
}
